import { Test, TestingModule } from '@nestjs/testing';
import { SituationsAdministrativesController } from './situations-administratives.controller';

describe('SituationsAdministrativesController', () => {
  let controller: SituationsAdministrativesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SituationsAdministrativesController],
    }).compile();

    controller = module.get<SituationsAdministrativesController>(SituationsAdministrativesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
