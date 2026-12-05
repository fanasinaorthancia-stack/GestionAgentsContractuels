import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SituationAdministrative } from './situation-administrative.entity';

@Injectable()
export class SituationsAdministrativesService {
  constructor(
    @InjectRepository(SituationAdministrative)
    private readonly situationRepository: Repository<SituationAdministrative>,
  ) {}

  async findAll(): Promise<SituationAdministrative[]> {
    return this.situationRepository.find({
      order: { id_situation: 'DESC' },
    });
  }

  async findOne(id: number): Promise<SituationAdministrative> {
    const situation = await this.situationRepository.findOne({
      where: { id_situation: id },
    });

    if (!situation) {
      throw new NotFoundException('Situation administrative introuvable');
    }

    return situation;
  }

  async create(data: Partial<SituationAdministrative>) {
    const situation = this.situationRepository.create(data);
    return this.situationRepository.save(situation);
  }

  async update(id: number, data: Partial<SituationAdministrative>) {
    const situation = await this.findOne(id);
    Object.assign(situation, data);
    return this.situationRepository.save(situation);
  }

  async remove(id: number) {
    const situation = await this.findOne(id);
    await this.situationRepository.remove(situation);

    return { message: 'Situation administrative supprimée avec succès' };
  }
}