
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

import { ZapsService } from './zaps.service';
import { Zap } from './zap.entity';

@Controller('zaps')
export class ZapsController {
  constructor(private readonly zapsService: ZapsService) {}

  @Post()
  create(@Body() data: Partial<Zap>) {
    return this.zapsService.create(data);
  }

  @Get()
  findAll() {
    return this.zapsService.findAll();
  }

  @Get('archived')
findArchived() {
  return this.zapsService.findArchived();
}

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.zapsService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Zap>,
  ) {
    return this.zapsService.update(id, data);
  }

  @Patch(':id/archive')
  archive(@Param('id', ParseIntPipe) id: number) {
    return this.zapsService.archive(id);
  }
  @Patch(':id/unarchive')
unarchive(@Param('id', ParseIntPipe) id: number) {
  return this.zapsService.unarchive(id);
}
}

