
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { AffectationsService } from './affectations.service';
import { Affectation } from './affectation.entity';

@Controller('affectations')
export class AffectationsController {
  constructor(
    private readonly affectationsService: AffectationsService,
  ) {}

  @Get()
  findAll(): Promise<Affectation[]> {
    return this.affectationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.affectationsService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Affectation>) {
    return this.affectationsService.create(data);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Affectation>,
  ) {
    return this.affectationsService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.affectationsService.remove(id);
  }
}
