import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const [
      totalProfiles,
      verifiedProfiles,
      totalKingdoms,
      totalUsers,
      totalArchiveEntries,
      pendingVerifications,
      recentRegistrations,
      profilesByKingdom,
      profilesByCountry,
      monthlyGrowth,
    ] = await Promise.all([
      this.prisma.personProfile.count(),
      this.prisma.personProfile.count({
        where: { verificationStatus: 'VERIFIED' },
      }),
      this.prisma.personProfile.groupBy({
        by: ['kingdom'],
        _count: true,
      }).then(result => result.length),
      this.prisma.user.count(),
      this.prisma.culturalArchiveEntry.count({
        where: { isApproved: true },
      }),
      this.prisma.verificationRequest.count({
        where: { status: 'PENDING' },
      }),
      this.prisma.personProfile.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          fullName: true,
          kingdom: true,
          createdAt: true,
        },
      }),
      this.prisma.personProfile.groupBy({
        by: ['kingdom'],
        _count: true,
        orderBy: {
          _count: {
            id: 'desc',
          },
        },
        take: 10,
      }),
      this.prisma.personProfile.groupBy({
        by: ['countryOfResidence'],
        _count: true,
        orderBy: {
          _count: {
            id: 'desc',
          },
        },
        take: 10,
      }),
      this.getMonthlyGrowth(),
    ]);

    return {
      totalProfiles,
      verifiedProfiles,
      totalKingdoms,
      totalUsers,
      totalArchiveEntries,
      pendingVerifications,
      recentRegistrations: recentRegistrations.map(reg => ({
        name: reg.fullName,
        kingdom: reg.kingdom || 'Unknown',
        date: reg.createdAt,
      })),
      topKingdoms: profilesByKingdom.map(item => ({
        name: item.kingdom || 'Unknown',
        count: item._count,
      })),
      topCountries: profilesByCountry.map(item => ({
        name: item.countryOfResidence || 'Unknown',
        count: item._count,
      })),
      monthlyGrowth,
    };
  }

  private async getMonthlyGrowth() {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyData = await this.prisma.personProfile.groupBy({
      by: ['createdAt'],
      where: {
        createdAt: {
          gte: sixMonthsAgo,
        },
      },
      _count: true,
    });

    // Group by month and format
    const monthlyStats = monthlyData.reduce((acc: any, item) => {
      const month = item.createdAt.toISOString().slice(0, 7); // YYYY-MM
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(monthlyStats).map(([month, count]) => ({
      month,
      count,
    }));
  }

  async getDemographics() {
    const [
      ageDistribution,
      educationLevels,
      occupationTypes,
      maritalStatus,
    ] = await Promise.all([
      this.getAgeDistribution(),
      this.prisma.personProfile.groupBy({
        by: ['education'],
        _count: true,
      }),
      this.prisma.personProfile.groupBy({
        by: ['occupation'],
        _count: true,
      }),
      this.prisma.personProfile.groupBy({
        by: ['maritalStatus'],
        _count: true,
      }),
    ]);

    return {
      ageDistribution,
      educationLevels: educationLevels.filter(item => item.education),
      occupationTypes: occupationTypes.filter(item => item.occupation),
      maritalStatus: maritalStatus.filter(item => item.maritalStatus),
    };
  }

  private async getAgeDistribution() {
    const profiles = await this.prisma.personProfile.findMany({
      select: {
        dateOfBirth: true,
      },
    });

    const ageGroups = {
      '0-18': 0,
      '19-30': 0,
      '31-45': 0,
      '46-60': 0,
      '61+': 0,
    };

    profiles.forEach((profile) => {
      if (profile.dateOfBirth) {
        const age = new Date().getFullYear() - profile.dateOfBirth.getFullYear();
        if (age <= 18) ageGroups['0-18']++;
        else if (age <= 30) ageGroups['19-30']++;
        else if (age <= 45) ageGroups['31-45']++;
        else if (age <= 60) ageGroups['46-60']++;
        else ageGroups['61+']++;
      }
    });

    return Object.entries(ageGroups).map(([range, count]) => ({
      range,
      count,
    }));
  }
}