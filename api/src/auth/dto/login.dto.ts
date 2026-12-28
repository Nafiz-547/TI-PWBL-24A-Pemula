import { IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsString()
  identifier: string; // Bisa diisi email atau username

  @IsString()
  @MinLength(1)
  password: string;
}