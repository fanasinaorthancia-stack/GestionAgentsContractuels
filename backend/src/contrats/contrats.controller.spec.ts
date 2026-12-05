import { Test, TestingModule } from '@nestjs/testing';
import { ContratsController } from './contrats.controller';

describe('ContratsController', () => {
  let controller: ContratsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContratsController],
    }).compile();

    controller = module.get<ContratsController>(ContratsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
