
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contrat } from './contrat.entity';

@Injectable()
export class ContratsService {
  constructor(
    @InjectRepository(Contrat)
    private readonly contratRepository: Repository<Contrat>,
  ) {}

  async create(data: Partial<Contrat>) {
    const existe = await this.contratRepository.findOneBy({
      numero_contrat: data.numero_contrat,
    });

    if (existe) {
      throw new ConflictException('Ce numéro de contrat existe déjà');
    }

    const contrat = this.contratRepository.create(data);
    return this.contratRepository.save(contrat);
  }

  async findAll() {
    return this.contratRepository.find({
      order: { id_contrat: 'DESC' },
    });
  }

  async search(mot: string) {
    if (!mot?.trim()) {
      return this.findAll();
    }

    return this.contratRepository
      .createQueryBuilder('contrat')
      .where(
        '(contrat.numero_contrat LIKE :mot OR contrat.type_contrat LIKE :mot OR contrat.statut_contrat LIKE :mot)',
        { mot: `%${mot.trim()}%` },
      )
      .orderBy('contrat.id_contrat', 'DESC')
      .getMany();
  }

  async findOne(id: number) {
    const contrat = await this.contratRepository.findOneBy({
      id_contrat: id,
    });

    if (!contrat) {
      throw new NotFoundException('Contrat introuvable');
    }

    return contrat;
  }

  async update(id: number, data: Partial<Contrat>) {
    const contrat = await this.findOne(id);
    Object.assign(contrat, data);
    return this.contratRepository.save(contrat);
  }

  async remove(id: number) {
    const contrat = await this.findOne(id);

    await this.contratRepository.remove(contrat);

    return { message: 'Contrat supprimé avec succès' };
  }
}
