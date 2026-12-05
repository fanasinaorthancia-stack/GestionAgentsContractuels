import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SituationAdministrative } from './situation-administrative.entity';
import { SituationsAdministrativesService } from './situations-administratives.service';
import { SituationsAdministrativesController } from './situations-administratives.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([SituationAdministrative]),
  ],
  controllers: [SituationsAdministrativesController],
  providers: [SituationsAdministrativesService],
  exports: [TypeOrmModule],
})
export class SituationsAdministrativesModule {}