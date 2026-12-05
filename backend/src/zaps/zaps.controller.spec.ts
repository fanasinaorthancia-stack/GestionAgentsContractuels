import { Test, TestingModule } from '@nestjs/testing';
import { ZapsController } from './zaps.controller';

describe('ZapsController', () => {
  let controller: ZapsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ZapsController],
    }).compile();

    controller = module.get<ZapsController>(ZapsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
