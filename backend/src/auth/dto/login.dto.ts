import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  @MaxLength(256)
  email: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  password: string;
}
