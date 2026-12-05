
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etablissement } from './etablissement.entity';

@Injectable()
export class EtablissementsService {
  constructor(
    @InjectRepository(Etablissement)
    private readonly repository: Repository<Etablissement>,
  ) {}

  async create(data: Partial<Etablissement>) {
    const etablissement = this.repository.create({
      numero: data.numero ?? null,
      code_etablissement: data.code_etablissement,
      nom_etablissement: data.nom_etablissement,
      id_zap: data.id_zap,
      adresse: data.adresse ?? null,
    });

    return this.repository.save(etablissement);
  }

  async findAll() {
    return this.repository.find({
      where: { actif: 1 },
      order: { nom_etablissement: 'ASC' },
    });
  }

  async findArchived() {
  return this.repository.find({
    where: { actif: 0 },
    order: { nom_etablissement: 'ASC' },
  });
}

  async findOne(id: number) {
    const etablissement = await this.repository.findOneBy({
      id_etablissement: id,
    });

    if (!etablissement) {
      throw new NotFoundException('Établissement introuvable');
    }

    return etablissement;
  }

  async update(id: number, data: Partial<Etablissement>) {
    const etablissement = await this.findOne(id);

    if (data.numero !== undefined) etablissement.numero = data.numero;
    if (data.code_etablissement !== undefined) {
      etablissement.code_etablissement = data.code_etablissement;
    }
    if (data.nom_etablissement !== undefined) {
      etablissement.nom_etablissement = data.nom_etablissement;
    }
    if (data.id_zap !== undefined) etablissement.id_zap = data.id_zap;
    if (data.adresse !== undefined) etablissement.adresse = data.adresse;

    return this.repository.save(etablissement);
  }

  async archive(id: number) {
    const etablissement = await this.findOne(id);
    etablissement.actif = 0;
    await this.repository.save(etablissement);

    return { message: 'Établissement archivé avec succès' };
  }

  async unarchive(id: number) {
  const etablissement = await this.repository.findOneBy({
    id_etablissement: id,
  });

  if (!etablissement) {
    throw new NotFoundException('Établissement introuvable');
  }

  etablissement.actif = 1;
  await this.repository.save(etablissement);

  return { message: 'Établissement désarchivé avec succès' };
}
}

