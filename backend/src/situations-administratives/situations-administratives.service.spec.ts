import { Test, TestingModule } from '@nestjs/testing';
import { SituationsAdministrativesService } from './situations-administratives.service';

describe('SituationsAdministrativesService', () => {
  let service: SituationsAdministrativesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SituationsAdministrativesService],
    }).compile();

    service = module.get<SituationsAdministrativesService>(SituationsAdministrativesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
