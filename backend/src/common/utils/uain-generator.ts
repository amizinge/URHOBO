import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UainGenerator {
  constructor(private prisma: PrismaService) {}

  private kingdomCodes: { [key: string]: string } = {
    'Okpe': 'OKP',
    'Urhobo': 'URH',
    'Agbon': 'AGB',
    'Ughelli': 'UGH',
    'Uvwie': 'UVW',
    'Udu': 'UDU',
    'Warri': 'WAR',
    'Sapele': 'SAP',
    'Ethiope': 'ETH',
    'Isoko': 'ISO',
    'Ijaw': 'IJA',
    'Itsekiri': 'ITS',
    'Other': 'OTH'
  };

  private getKingdomCode(kingdom: string): string {
    return this.kingdomCodes[kingdom] || this.kingdomCodes['Other'];
  }

  private generateRandomSegment(): string {
    // Generate 4-digit random number
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  async generateUAIN(kingdom: string, profileId: string): Promise<string> {
    const kingdomCode = this.getKingdomCode(kingdom);
    const currentYear = new Date().getFullYear();
    const randomSegment = this.generateRandomSegment();
    
    // Try different combinations until we find a unique UAIN
    let attempts = 0;
    const maxAttempts = 10;
    
    while (attempts < maxAttempts) {
      const uain = `URH-${kingdomCode}-${currentYear}-${randomSegment}`;
      
      // Check if UAIN already exists
      const existingProfile = await this.prisma.personProfile.findUnique({
        where: { uain }
      });
      
      if (!existingProfile) {
        return uain;
      }
      
      // If exists, generate new random segment
      attempts++;
    }
    
    // Fallback: use profile ID hash if all attempts fail
    const hash = this.simpleHash(profileId);
    return `URH-${kingdomCode}-${currentYear}-${hash.substring(0, 4)}`;
  }

  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString();
  }

  validateUAIN(uain: string): boolean {
    // UAIN format: URH-XXX-YYYY-NNNN
    const uainPattern = /^URH-[A-Z]{3}-\d{4}-\d{4}$/;
    return uainPattern.test(uain);
  }

  extractKingdomFromUAIN(uain: string): string | null {
    if (!this.validateUAIN(uain)) {
      return null;
    }
    
    const parts = uain.split('-');
    const kingdomCode = parts[1];
    
    // Reverse lookup kingdom code
    for (const [kingdom, code] of Object.entries(this.kingdomCodes)) {
      if (code === kingdomCode) {
        return kingdom;
      }
    }
    
    return null;
  }
}