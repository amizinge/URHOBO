import { IsString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { RelationType } from '@prisma/client';

export class CreateRelationDto {
  @ApiProperty({ description: 'ID of the profile creating the relation' })
  @IsString()
  fromProfileId: string;

  @ApiProperty({ description: 'UAIN of the target profile' })
  @IsString()
  toProfileUain: string;

  @ApiProperty({ enum: RelationType, description: 'Type of family relation' })
  @IsEnum(RelationType)
  relationType: RelationType;
}