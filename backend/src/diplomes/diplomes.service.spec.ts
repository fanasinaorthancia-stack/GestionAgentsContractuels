import { Test, TestingModule } from '@nestjs/testing';
import { DiplomesService } from './diplomes.service';

describe('DiplomesService', () => {
  let service: DiplomesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DiplomesService],
    }).compile();

    service = module.get<DiplomesService>(DiplomesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
