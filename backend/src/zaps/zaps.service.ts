
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Zap } from './zap.entity';

@Injectable()
export class ZapsService {
  constructor(
    @InjectRepository(Zap)
    private readonly zapRepository: Repository<Zap>,
  ) {}

  async create(data: Partial<Zap>) {
    const zap = this.zapRepository.create({
      code_zap: data.code_zap,
      nom_zap: data.nom_zap,
      description: data.description ?? null,
    });

    return this.zapRepository.save(zap);
  }

  async findAll() {
    return this.zapRepository.find({
      where: { actif: 1 },
      order: { nom_zap: 'ASC' },
    });
  }

  async findArchived() {
    return this.zapRepository.find({
      where: { actif: 0 },
      order: { nom_zap: 'ASC' },
    });
  }

  async findOne(id: number) {
    const zap = await this.zapRepository.findOneBy({ id_zap: id });

    if (!zap) {
      throw new NotFoundException('ZAP introuvable');
    }

    return zap;
  }

  async update(id: number, data: Partial<Zap>) {
    const zap = await this.findOne(id);

    if (data.code_zap !== undefined) zap.code_zap = data.code_zap;
    if (data.nom_zap !== undefined) zap.nom_zap = data.nom_zap;
    if (data.description !== undefined) {
      zap.description = data.description;
    }

    return this.zapRepository.save(zap);
  }

  async archive(id: number) {
    const zap = await this.findOne(id);
    zap.actif = 0;
    await this.zapRepository.save(zap);

    return { message: 'ZAP archivé avec succès' };
  }

  async unarchive(id: number) {
    const zap = await this.zapRepository.findOneBy({ id_zap: id });

    if (!zap) {
      throw new NotFoundException('ZAP introuvable');
    }

    zap.actif = 1;
    await this.zapRepository.save(zap);

    return { message: 'ZAP désarchivé avec succès' };
  }
}
