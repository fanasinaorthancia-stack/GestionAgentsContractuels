
import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { EtablissementsService } from './etablissements.service';
import { Etablissement } from './etablissement.entity';

@Controller('etablissements')
export class EtablissementsController {
  constructor(private readonly service: EtablissementsService) {}

  @Post()
  create(@Body() data: Partial<Etablissement>) {
    return this.service.create(data);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('archived')
findArchived() {
  return this.service.findArchived();
}

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Etablissement>,
  ) {
    return this.service.update(id, data);
  }

  @Patch(':id/archive')
  archive(@Param('id', ParseIntPipe) id: number) {
    return this.service.archive(id);
  }
  @Patch(':id/unarchive')
unarchive(@Param('id', ParseIntPipe) id: number) {
  return this.service.unarchive(id);
}
}

