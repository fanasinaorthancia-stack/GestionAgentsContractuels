
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Contrat } from './contrat.entity';
import { ContratsService } from './contrats.service';
import { ContratsController } from './contrats.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Contrat])],
  controllers: [ContratsController],
  providers: [ContratsService],
  exports: [ContratsService],
})
export class ContratsModule {}

