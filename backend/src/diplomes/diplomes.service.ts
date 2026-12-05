import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Diplome } from './diplome.entity';
import { unlinkSync, existsSync } from 'fs';
import { join } from 'path';

const uploadDir = join(process.cwd(), 'uploads', 'diplomes');

@Injectable()
export class DiplomesService {
  constructor(
    @InjectRepository(Diplome)
    private readonly diplomeRepository: Repository<Diplome>,
  ) {}

  async findAll(): Promise<Diplome[]> {
    return this.diplomeRepository.find({
      order: { date_creation: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Diplome> {
    const diplome = await this.diplomeRepository.findOne({
      where: { id_diplome: id },
    });

    if (!diplome) {
      throw new NotFoundException('Diplôme introuvable.');
    }

    return diplome;
  }

  async create(data: any, file?: Express.Multer.File): Promise<Diplome> {
    if (!data.id_agent || !data.intitule_diplome) {
      throw new BadRequestException(
        "L'agent et l'intitulé du diplôme sont obligatoires.",
      );
    }

    const diplome = this.diplomeRepository.create({
      id_agent: Number(data.id_agent),
      intitule_diplome: data.intitule_diplome,
      etablissement_formation: data.etablissement_formation || null,
      specialite: data.specialite || null,
      annee_obtention: data.annee_obtention
        ? Number(data.annee_obtention)
        : null,
      fichier_justificatif: file ? file.filename : null,
    });

    return this.diplomeRepository.save(diplome);
  }

  async update(
    id: number,
    data: any,
    file?: Express.Multer.File,
  ): Promise<Diplome> {
    const diplome = await this.findOne(id);

    if (data.id_agent !== undefined) {
      diplome.id_agent = Number(data.id_agent);
    }

    if (data.intitule_diplome !== undefined) {
      diplome.intitule_diplome = data.intitule_diplome;
    }

    if (data.etablissement_formation !== undefined) {
      diplome.etablissement_formation =
        data.etablissement_formation || null;
    }

    if (data.specialite !== undefined) {
      diplome.specialite = data.specialite || null;
    }

    if (data.annee_obtention !== undefined) {
      diplome.annee_obtention = data.annee_obtention
        ? Number(data.annee_obtention)
        : null;
    }

    if (file) {
      this.deleteFile(diplome.fichier_justificatif);
      diplome.fichier_justificatif = file.filename;
    }

    return this.diplomeRepository.save(diplome);
  }

  async remove(id: number): Promise<{ message: string }> {
    const diplome = await this.findOne(id);

    this.deleteFile(diplome.fichier_justificatif);

    await this.diplomeRepository.remove(diplome);

    return { message: 'Diplôme supprimé avec succès.' };
  }

  private deleteFile(filename: string | null) {
    if (!filename) return;

    const filePath = join(uploadDir, filename);

    if (existsSync(filePath)) {
      unlinkSync(filePath);
    }
  }
}