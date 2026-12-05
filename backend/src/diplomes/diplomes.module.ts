import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Diplome } from './diplome.entity';
import { DiplomesService } from './diplomes.service';
import { DiplomesController } from './diplomes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Diplome])],
  controllers: [DiplomesController],
  providers: [DiplomesService],
  exports: [DiplomesService],
})
export class DiplomesModule {}