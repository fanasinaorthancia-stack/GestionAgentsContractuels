import { Test, TestingModule } from '@nestjs/testing';
import { HistoriqueActionsController } from './historique-actions.controller';

describe('HistoriqueActionsController', () => {
  let controller: HistoriqueActionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HistoriqueActionsController],
    }).compile();

    controller = module.get<HistoriqueActionsController>(HistoriqueActionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
