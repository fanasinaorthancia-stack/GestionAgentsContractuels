
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Zap } from './zap.entity';
import { ZapsController } from './zaps.controller';
import { ZapsService } from './zaps.service';

@Module({
  imports: [TypeOrmModule.forFeature([Zap])],
  controllers: [ZapsController],
  providers: [ZapsService],
})
export class ZapsModule {}
