import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PrivacyLevel } from '@prisma/client';

export class UpdateProfileDto {
  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @IsString()
  fullName?: string;

  @ApiProperty({ example: 'Okpe', required: false })
  @IsOptional()
  @IsString()
  clan?: string;

  @ApiProperty({ example: 'Orerokpe', required: false })
  @IsOptional()
  @IsString()
  village?: string;

  @ApiProperty({ example: 'Okpe Kingdom', required: false })
  @IsOptional()
  @IsString()
  kingdom?: string;

  @ApiProperty({ example: 'Michael Doe', required: false })
  @IsOptional()
  @IsString()
  fatherName?: string;

  @ApiProperty({ example: 'David Doe', required: false })
  @IsOptional()
  @IsString()
  grandfatherName?: string;

  @ApiProperty({ example: 'James Doe', required: false })
  @IsOptional()
  @IsString()
  greatgrandfatherName?: string;

  @ApiProperty({ example: '1990-01-15', required: false })
  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @ApiProperty({ example: 'Warri', required: false })
  @IsOptional()
  @IsString()
  placeOfBirth?: string;

  @ApiProperty({ example: 'Nigeria', required: false })
  @IsOptional()
  @IsString()
  countryOfResidence?: string;

  @ApiProperty({ example: 'Delta', required: false })
  @IsOptional()
  @IsString()
  stateOfResidence?: string;

  @ApiProperty({ example: 'Warri', required: false })
  @IsOptional()
  @IsString()
  cityOfResidence?: string;

  @ApiProperty({ example: 'Bachelor\'s Degree', required: false })
  @IsOptional()
  @IsString()
  education?: string;

  @ApiProperty({ example: 'Engineer', required: false })
  @IsOptional()
  @IsString()
  occupation?: string;

  @ApiProperty({ example: 'Married', required: false })
  @IsOptional()
  @IsString()
  maritalStatus?: string;

  @ApiProperty({ example: 'PUBLIC', enum: PrivacyLevel, required: false })
  @IsOptional()
  @IsEnum(PrivacyLevel)
  privacyContactInfo?: PrivacyLevel;

  @ApiProperty({ example: 'PUBLIC', enum: PrivacyLevel, required: false })
  @IsOptional()
  @IsEnum(PrivacyLevel)
  privacyLocation?: PrivacyLevel;
}