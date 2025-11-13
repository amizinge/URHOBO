import { IsEmail, IsString, MinLength, IsOptional, IsPhoneNumber, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: '+2341234567890', required: false })
  @IsOptional()
  @IsPhoneNumber()
  phone?: string;

  @ApiProperty({ example: 'en', enum: ['en', 'ur'], required: false })
  @IsOptional()
  @IsIn(['en', 'ur'])
  preferredLanguage?: string;
}