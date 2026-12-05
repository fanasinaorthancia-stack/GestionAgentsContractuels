import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HistoriqueAction } from './historique-action.entity';

@Injectable()
export class HistoriqueActionsService {
  constructor(
    @InjectRepository(HistoriqueAction)
    private readonly historiqueRepository: Repository<HistoriqueAction>,
  ) {}

 
async findAll(): Promise<HistoriqueAction[]> {
  return this.historiqueRepository.find({
    relations: {
      utilisateur: true,
    },
    order: { date_action: 'DESC' },
  });
}


  async findOne(id: number): Promise<HistoriqueAction> {
    const historique = await this.historiqueRepository.findOne({
      where: { id_historique: id },
    });

    if (!historique) {
      throw new NotFoundException('Historique introuvable');
    }

    return historique;
  }
  async create(data: Partial<HistoriqueAction>) {
  const historique = this.historiqueRepository.create(data);
  return this.historiqueRepository.save(historique);
}
}