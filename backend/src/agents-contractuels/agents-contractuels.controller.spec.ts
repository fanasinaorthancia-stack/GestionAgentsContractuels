import { Test, TestingModule } from '@nestjs/testing';
import { AgentsContractuelsController } from './agents-contractuels.controller';

describe('AgentsContractuelsController', () => {
  let controller: AgentsContractuelsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AgentsContractuelsController],
    }).compile();

    controller = module.get<AgentsContractuelsController>(AgentsContractuelsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
