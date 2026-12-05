import { Test, TestingModule } from '@nestjs/testing';
import { DiplomesController } from './diplomes.controller';

describe('DiplomesController', () => {
  let controller: DiplomesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DiplomesController],
    }).compile();

    controller = module.get<DiplomesController>(DiplomesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
