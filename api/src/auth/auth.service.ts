import { Injectable, ConflictException, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { OAuth2Client } from 'google-auth-library';
import { Prisma } from '../generated/prisma/client.js';
import { Role } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service';
import { AuthenticatedUser } from './decorators/current-user.decorator';
import { GoogleLoginDto } from './dto/google-login.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

const safeUserSelect = {
  id: true,
  name: true,
  username: true,
  email: true,
  avatarUrl: true,
  role: true,
  managedDivisionId: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

@Injectable()
export class AuthService {
    private readonly googleClient = new OAuth2Client();

    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ){}

    async register(dto: RegisterDto) {
        const email = dto.email.trim().toLowerCase();
        const username = dto.username.trim().toLowerCase();
        const hashedPassword = await bcrypt.hash(dto.password, 10);

        try {
            const user = await this.prisma.user.create({
                data: {
                    name: dto.name.trim(),
                    username,
                    email,
                    password: hashedPassword,
                    role: Role.MEMBER,
                },
                select: safeUserSelect,
            });

            const accessToken = await this.signToken(user);
            return {
                message: 'Registrasi berhasil',
                data: {accessToken, user},
            };
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002' 
            ) {
                throw new ConflictException('Email atau username sudah digunakan');
            }
            throw error;
        }
    }
    async login(dto: LoginDto) {
        const identifier = dto.identifier.trim().toLowerCase();
        const userRecord = await this.prisma.user.findFirst({
            where: {
                OR: [{ email: identifier }, { username: identifier}],
            },
        });

        if (!userRecord || !userRecord.password) {
            throw new UnauthorizedException('Email/Username atau password salah');
        }

        const isPasswordValid = await bcrypt.compare(
            dto.password,
            userRecord.password,
        );
        
        if (!isPasswordValid) {
            throw new UnauthorizedException('Email/Username atau password salah');
        }

        const { password: _password, googleId: _googleId, ...user } = userRecord;
        const accessToken = await this.signToken(user);

        return {
            message: 'Login berhasil',
            data: { accessToken, user },
        };
    }

    async googleLogin(dto: GoogleLoginDto) {
        const googleClientId = this.configService.get<string>('GOOGLE_CLIENT_ID');
        if (!googleClientId || googleClientId.startsWith('ISI_NANTI')) {
            throw new InternalServerErrorException(
                'GOOGLE_CLIENT_ID belum dikonfigurasi di .env',
            );
        }

        let payload;
        try {
            const ticket = await this.googleClient.verifyIdToken({
                idToken: dto.idToken,
                audience: googleClientId,
            });
            payload = ticket.getPayload();
        } catch {
            throw new UnauthorizedException('Token Google tidak valid atau kadaluwarsa');
        }

        if (!payload?.sub || !payload.email || !payload.email_verified) {
            throw new UnauthorizedException('Email Google belum terverifikasi');
        }

        const email = payload.email.toLowerCase();
        const existingByGoogle = await this.prisma.user.findUnique({
            where: { googleId: payload.sub },
            select: safeUserSelect,
        });

        let user: AuthenticatedUser;

        if (existingByGoogle) {
            user = existingByGoogle;
        } else {
            const existingByEmail = await this.prisma.user.findUnique({
                where: { email },
            });
            
            if (existingByEmail) {
                if (existingByEmail.googleId && existingByEmail.googleId !== payload.sub) {
                    throw new UnauthorizedException(
                        'Akun Google ini sudah terhubung dengan akun lain. Silakan gunakan akun Google yang sesuai.',
                    );
                }

                user = await this.prisma.user.update({
                    where: { id: existingByEmail.id },
                    data: {
                        googleId: payload.sub,
                        avatarUrl: existingByEmail.avatarUrl ?? payload.picture ?? null,
                    },
                    select: safeUserSelect,
                });
            } else {
                const baseUsername = email
                    .split('@')[0]
                    .replace(/[^a-zA-Z0-9_]/g, '')
                    .slice(0, 20);
                const suffix = randomBytes(3).toString('hex');

                user = await this.prisma.user.create({
                    data: {
                        name: payload.name?.trim() || baseUsername,
                        username: `${baseUsername}_${suffix}`,
                        email,
                        googleId: payload.sub,
                        avatarUrl: payload.picture ?? null,
                        role: Role.MEMBER,
                    },
                    select: safeUserSelect,
                });
            }
        }

        const accessToken = await this.signToken(user);
        return {
            message: 'Login Google Berhasil'
            data: { accessToken, user },
        };
    }

    private async signToken(user: Pick<AuthenticatedUser, 'id' | 'email' | 'role'>) {
        return this.jwtService.signAsync({
            sub: user.id,
            email: user.email,
            role: user.role,
        });   
    }
}
