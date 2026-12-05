import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';

import { SituationsAdministrativesService } from './situations-administratives.service';
import { SituationAdministrative } from './situation-administrative.entity';

@Controller('situations-administratives')
export class SituationsAdministrativesController {
  constructor(
    private readonly situationsService: SituationsAdministrativesService,
  ) {}

  @Get()
  findAll(): Promise<SituationAdministrative[]> {
    return this.situationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.situationsService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<SituationAdministrative>) {
    return this.situationsService.create(data);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<SituationAdministrative>,
  ) {
    return this.situationsService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.situationsService.remove(id);
  }
}