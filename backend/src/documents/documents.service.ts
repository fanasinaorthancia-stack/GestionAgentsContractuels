import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Document } from './document.entity';

import { unlink } from 'fs/promises';
import { join } from 'path';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Document)
    private readonly documentRepository: Repository<Document>,
  ) {}

  // Liste de tous les documents
  async findAll(): Promise<Document[]> {
    return this.documentRepository.find({
      order: {
        date_ajout: 'DESC',
      },
    });
  }

  // Recherche d'un document par ID
  async findOne(id: number): Promise<Document> {
    const document = await this.documentRepository.findOne({
      where: {
        id_document: id,
      },
    });

    if (!document) {
      throw new NotFoundException('Document introuvable');
    }

    return document;
  }

  // Ajouter un document
  async create(
    data: Partial<Document>,
    file: Express.Multer.File,
  ): Promise<Document> {
    if (!file) {
      throw new BadRequestException(
        'Veuillez sélectionner un fichier',
      );
    }

    if (!data.id_agent || !data.type_document) {
      throw new BadRequestException(
        "L'agent et le type de document sont obligatoires",
      );
    }

    const document = new Document();

    document.id_agent = Number(data.id_agent);
    document.type_document = data.type_document;
    document.nom_document = file.originalname;
    document.chemin_fichier = file.filename;

    document.date_document = data.date_document || null;
    document.description = data.description || null;

    document.id_utilisateur = data.id_utilisateur
      ? Number(data.id_utilisateur)
      : null;

    return this.documentRepository.save(document);
  }

  // Supprimer un document
  async remove(id: number) {
    const document = await this.findOne(id);

    await this.documentRepository.remove(document);

    const filePath = join(
      process.cwd(),
      'uploads',
      'documents',
      document.chemin_fichier,
    );

    try {
      await unlink(filePath);
    } catch {
      // Le fichier est déjà absent.
    }

    return {
      message: 'Document supprimé avec succès',
    };
  }
}