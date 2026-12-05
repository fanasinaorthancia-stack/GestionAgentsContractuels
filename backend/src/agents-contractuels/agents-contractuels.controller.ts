
import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { AgentsContractuelsService } from './agents-contractuels.service';
import { AgentContractuel } from './agent-contractuel.entity';

@Controller('agents-contractuels')
export class AgentsContractuelsController {
  constructor(
    private readonly agentsService: AgentsContractuelsService,
  ) {}

  @Post()
  create(@Body() data: Partial<AgentContractuel>) {
    return this.agentsService.create(data);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    if (search) {
      return this.agentsService.search(search);
    }

    return this.agentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.agentsService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<AgentContractuel>,
  ) {
    return this.agentsService.update(id, data);
  }

  @Patch(':id/archive')
  archive(@Param('id', ParseIntPipe) id: number) {
    return this.agentsService.archive(id);
  }

    @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.agentsService.remove(id);
  }
}
