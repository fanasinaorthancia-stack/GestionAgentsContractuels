
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Affectation } from './affectation.entity';
import { AffectationsService } from './affectations.service';
import { AffectationsController } from './affectations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Affectation])],
  controllers: [AffectationsController],
  providers: [AffectationsService],
  exports: [TypeOrmModule],
})
export class AffectationsModule {}
