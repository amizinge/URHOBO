import { Module } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { ProfilesController } from './profiles.controller';
import { UainGenerator } from '../common/utils/uain-generator';

@Module({
  providers: [ProfilesService, UainGenerator],
  controllers: [ProfilesController],
  exports: [ProfilesService],
})
export class ProfilesModule {}