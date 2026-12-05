import { Test, TestingModule } from '@nestjs/testing';
import { AgentsContractuelsService } from './agents-contractuels.service';

describe('AgentsContractuelsService', () => {
  let service: AgentsContractuelsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AgentsContractuelsService],
    }).compile();

    service = module.get<AgentsContractuelsService>(AgentsContractuelsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
