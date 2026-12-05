
import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';

import { ContratsService } from './contrats.service';
import { Contrat } from './contrat.entity';

@Controller('contrats')
export class ContratsController {
  constructor(
    private readonly contratsService: ContratsService,
  ) {}

  @Post()
  create(@Body() data: Partial<Contrat>) {
    return this.contratsService.create(data);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    if (search) {
      return this.contratsService.search(search);
    }

    return this.contratsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.contratsService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Contrat>,
  ) {
    return this.contratsService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.contratsService.remove(id);
  }
}
