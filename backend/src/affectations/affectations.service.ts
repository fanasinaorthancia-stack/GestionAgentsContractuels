
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Affectation } from './affectation.entity';

@Injectable()
export class AffectationsService {
  constructor(
    @InjectRepository(Affectation)
    private readonly affectationRepository: Repository<Affectation>,
  ) {}

  async findAll(): Promise<Affectation[]> {
    return this.affectationRepository.find({
      order: { id_affectation: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Affectation> {
    const affectation = await this.affectationRepository.findOne({
      where: { id_affectation: id },
    });

    if (!affectation) {
      throw new NotFoundException('Affectation introuvable');
    }

    return affectation;
  }

  async create(data: Partial<Affectation>): Promise<Affectation> {
    const nouvelleAffectation =
      this.affectationRepository.create(data);

    return this.affectationRepository.save(nouvelleAffectation);
  }

  async update(
    id: number,
    data: Partial<Affectation>,
  ): Promise<Affectation> {
    const affectation = await this.findOne(id);

    Object.assign(affectation, data);

    return this.affectationRepository.save(affectation);
  }

  async remove(id: number): Promise<{ message: string }> {
    const affectation = await this.findOne(id);

    await this.affectationRepository.remove(affectation);

    return { message: 'Affectation supprimée avec succès' };
  }
}
