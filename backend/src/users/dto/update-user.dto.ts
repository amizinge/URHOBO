import { IsString, IsOptional, IsPhoneNumber, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({ example: '+2341234567890', required: false })
  @IsOptional()
  @IsPhoneNumber()
  phone?: string;

  @ApiProperty({ example: 'Nigeria', required: false })
  @IsOptional()
  @IsString()
  country?: string;

  @ApiProperty({ example: 'Delta', required: false })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiProperty({ example: 'Warri', required: false })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiProperty({ example: 'en', enum: ['en', 'ur'], required: false })
  @IsOptional()
  @IsIn(['en', 'ur'])
  preferredLanguage?: string;
}