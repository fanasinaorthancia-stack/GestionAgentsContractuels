import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { HistoriqueActionsService } from './historique-actions.service';
import { HistoriqueAction } from './historique-action.entity';

@Controller('historique-actions')
export class HistoriqueActionsController {
  constructor(
    private readonly historiqueService: HistoriqueActionsService,
  ) {}

  @Get()
  findAll(): Promise<HistoriqueAction[]> {
    return this.historiqueService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.historiqueService.findOne(id);
  }

  @Post()
create(@Body() data: Partial<HistoriqueAction>) {
  return this.historiqueService.create(data);
}
}