
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgentsContractuelsController } from './agents-contractuels.controller';
import { AgentsContractuelsService } from './agents-contractuels.service';
import { AgentContractuel } from './agent-contractuel.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AgentContractuel])],
  controllers: [AgentsContractuelsController],
  providers: [AgentsContractuelsService],
})
export class AgentsContractuelsModule {}

