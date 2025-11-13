import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UainGenerator } from '../common/utils/uain-generator';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(
    private prisma: PrismaService,
    private uainGenerator: UainGenerator,
  ) {}

  async create(userId: string, createProfileDto: CreateProfileDto) {
    // Check if user already has a profile
    const existingProfile = await this.prisma.personProfile.findUnique({
      where: { userId },
    });

    if (existingProfile) {
      throw new ConflictException('User already has a profile');
    }

    // Generate UAIN
    const uain = await this.uainGenerator.generateUAIN(
      createProfileDto.kingdom || 'Other',
      userId,
    );

    return this.prisma.personProfile.create({
      data: {
        uain,
        userId,
        ...createProfileDto,
      },
    });
  }

  async findByUAIN(uain: string, requesterId?: string) {
    const profile = await this.prisma.personProfile.findUnique({
      where: { uain },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            verificationStatus: true,
          },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    // Apply privacy filters if not the owner or admin
    if (requesterId && profile.userId !== requesterId) {
      const requester = await this.prisma.user.findUnique({
        where: { id: requesterId },
      });

      if (!requester || requester.role === 'USER') {
        // Apply privacy restrictions
        if (profile.privacyContactInfo === 'PRIVATE') {
          delete profile.user.email;
        }
        if (profile.privacyLocation === 'PRIVATE') {
          delete profile.cityOfResidence;
          delete profile.stateOfResidence;
          delete profile.countryOfResidence;
        }
      }
    }

    return profile;
  }

  async findAll(
    page: number = 1,
    limit: number = 20,
    search?: string,
    kingdom?: string,
    clan?: string,
    village?: string,
  ) {
    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: 'insensitive' } },
        { uain: { contains: search, mode: 'insensitive' } },
        { fatherName: { contains: search, mode: 'insensitive' } },
        { grandfatherName: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (kingdom) {
      where.kingdom = { contains: kingdom, mode: 'insensitive' };
    }

    if (clan) {
      where.clan = { contains: clan, mode: 'insensitive' };
    }

    if (village) {
      where.village = { contains: village, mode: 'insensitive' };
    }

    const [profiles, total] = await Promise.all([
      this.prisma.personProfile.findMany({
        where,
        skip,
        take: limit,
        select: {
          id: true,
          uain: true,
          fullName: true,
          clan: true,
          village: true,
          kingdom: true,
          profilePhotoUrl: true,
          verificationStatus: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.personProfile.count({ where }),
    ]);

    return {
      data: profiles,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async update(uain: string, userId: string, updateProfileDto: UpdateProfileDto) {
    const profile = await this.prisma.personProfile.findUnique({
      where: { uain },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    if (profile.userId !== userId) {
      throw new ForbiddenException('You can only update your own profile');
    }

    return this.prisma.personProfile.update({
      where: { uain },
      data: updateProfileDto,
    });
  }

  async delete(uain: string, userId: string) {
    const profile = await this.prisma.personProfile.findUnique({
      where: { uain },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    if (profile.userId !== userId) {
      throw new ForbiddenException('You can only delete your own profile');
    }

    return this.prisma.personProfile.delete({
      where: { uain },
    });
  }

  async getStats() {
    const [
      totalProfiles,
      verifiedProfiles,
      profilesByKingdom,
      profilesByCountry,
    ] = await Promise.all([
      this.prisma.personProfile.count(),
      this.prisma.personProfile.count({
        where: { verificationStatus: 'VERIFIED' },
      }),
      this.prisma.personProfile.groupBy({
        by: ['kingdom'],
        _count: true,
        orderBy: {
          _count: {
            id: 'desc',
          },
        },
      }),
      this.prisma.personProfile.groupBy({
        by: ['countryOfResidence'],
        _count: true,
        orderBy: {
          _count: {
            id: 'desc',
          },
        },
      }),
    ]);

    return {
      totalProfiles,
      verifiedProfiles,
      profilesByKingdom: profilesByKingdom.reduce((acc, item) => {
        acc[item.kingdom || 'Unknown'] = item._count;
        return acc;
      }, {}),
      profilesByCountry: profilesByCountry.reduce((acc, item) => {
        acc[item.countryOfResidence || 'Unknown'] = item._count;
        return acc;
      }, {}),
    };
  }
}