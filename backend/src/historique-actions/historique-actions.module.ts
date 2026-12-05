import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { HistoriqueAction } from './historique-action.entity';
import { HistoriqueActionsService } from './historique-actions.service';
import { HistoriqueActionsController } from './historique-actions.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([HistoriqueAction]),
  ],
  controllers: [HistoriqueActionsController],
  providers: [HistoriqueActionsService],
  exports: [TypeOrmModule],
})
export class HistoriqueActionsModule {}