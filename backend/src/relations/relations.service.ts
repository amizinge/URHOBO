import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RelationsService {
  constructor(private prisma: PrismaService) {}

  async createRelation(
    fromProfileId: string,
    toProfileUain: string,
    relationType: string,
    createdByUserId: string,
  ) {
    // Find the target profile by UAIN
    const toProfile = await this.prisma.personProfile.findUnique({
      where: { uain: toProfileUain },
    });

    if (!toProfile) {
      throw new NotFoundException('Target profile not found');
    }

    // Check if relation already exists
    const existingRelation = await this.prisma.familyRelation.findFirst({
      where: {
        fromProfileId,
        toProfileId: toProfile.id,
        relationType,
      },
    });

    if (existingRelation) {
      throw new ConflictException('Relation already exists');
    }

    // Create the relation
    const relation = await this.prisma.familyRelation.create({
      data: {
        fromProfileId,
        toProfileId: toProfile.id,
        relationType,
        createdByUserId,
      },
    });

    // Create reverse relation for certain types
    if (this.shouldCreateReverseRelation(relationType)) {
      const reverseType = this.getReverseRelationType(relationType);
      await this.prisma.familyRelation.create({
        data: {
          fromProfileId: toProfile.id,
          toProfileId: fromProfileId,
          relationType: reverseType,
          createdByUserId,
        },
      });
    }

    return relation;
  }

  async getFamilyTree(profileId: string, userId?: string) {
    const profile = await this.prisma.personProfile.findUnique({
      where: { id: profileId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    // Check privacy permissions
    if (userId && profile.userId !== userId) {
      const requester = await this.prisma.user.findUnique({
        where: { id: userId },
      });

      if (!requester || requester.role === 'USER') {
        // Apply privacy filters here if needed
      }
    }

    // Get all relations for this profile
    const relations = await this.prisma.familyRelation.findMany({
      where: {
        OR: [
          { fromProfileId: profileId },
          { toProfileId: profileId },
        ],
      },
      include: {
        fromProfile: {
          select: {
            id: true,
            uain: true,
            fullName: true,
            profilePhotoUrl: true,
          },
        },
        toProfile: {
          select: {
            id: true,
            uain: true,
            fullName: true,
            profilePhotoUrl: true,
          },
        },
      },
    });

    // Organize relations by type
    const familyTree = {
      profile: {
        id: profile.id,
        uain: profile.uain,
        fullName: profile.fullName,
        profilePhotoUrl: profile.profilePhotoUrl,
      },
      parents: [] as any[],
      children: [] as any[],
      spouses: [] as any[],
      siblings: [] as any[],
    };

    relations.forEach((relation) => {
      const isFromProfile = relation.fromProfileId === profileId;
      const targetProfile = isFromProfile ? relation.toProfile : relation.fromProfile;
      
      switch (relation.relationType) {
        case 'PARENT':
          if (!isFromProfile) {
            familyTree.parents.push({
              ...targetProfile,
              relationType: 'PARENT',
            });
          }
          break;
        case 'CHILD':
          if (isFromProfile) {
            familyTree.children.push({
              ...targetProfile,
              relationType: 'CHILD',
            });
          }
          break;
        case 'SPOUSE':
          familyTree.spouses.push({
            ...targetProfile,
            relationType: 'SPOUSE',
          });
          break;
        case 'SIBLING':
          familyTree.siblings.push({
            ...targetProfile,
            relationType: 'SIBLING',
          });
          break;
      }
    });

    return familyTree;
  }

  async deleteRelation(relationId: string, userId: string) {
    const relation = await this.prisma.familyRelation.findUnique({
      where: { id: relationId },
    });

    if (!relation) {
      throw new NotFoundException('Relation not found');
    }

    // Check if user has permission to delete
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN' && relation.createdByUserId !== userId)) {
      throw new ForbiddenException('You do not have permission to delete this relation');
    }

    return this.prisma.familyRelation.delete({
      where: { id: relationId },
    });
  }

  private shouldCreateReverseRelation(type: string): boolean {
    return ['PARENT', 'CHILD'].includes(type);
  }

  private getReverseRelationType(type: string): string {
    switch (type) {
      case 'PARENT':
        return 'CHILD';
      case 'CHILD':
        return 'PARENT';
      default:
        return type;
    }
  }
}