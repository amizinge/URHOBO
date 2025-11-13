import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RelationsService } from './relations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateRelationDto } from './dto/create-relation.dto';

@ApiTags('Family Relations')
@Controller('relations')
export class RelationsController {
  constructor(private relationsService: RelationsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create family relation' })
  @ApiResponse({ status: 201, description: 'Relation created successfully' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  @ApiResponse({ status: 409, description: 'Relation already exists' })
  async createRelation(@Request() req, @Body() createRelationDto: CreateRelationDto) {
    return this.relationsService.createRelation(
      createRelationDto.fromProfileId,
      createRelationDto.toProfileUain,
      createRelationDto.relationType,
      req.user.id,
    );
  }

  @Get(':uain/tree')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get family tree for profile' })
  @ApiResponse({ status: 200, description: 'Family tree retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async getFamilyTree(@Param('uain') uain: string, @Request() req) {
    // First find the profile by UAIN
    const profile = await this.relationsService['prisma'].personProfile.findUnique({
      where: { uain },
    });

    if (!profile) {
      throw new Error('Profile not found');
    }

    return this.relationsService.getFamilyTree(profile.id, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete family relation' })
  @ApiResponse({ status: 200, description: 'Relation deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @ApiResponse({ status: 404, description: 'Relation not found' })
  async deleteRelation(@Param('id') id: string, @Request() req) {
    return this.relationsService.deleteRelation(id, req.user.id);
  }
}