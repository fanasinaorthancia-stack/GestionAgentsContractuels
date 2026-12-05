import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  Res,
  ParseIntPipe,
  BadRequestException,
  StreamableFile,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

import type { Response } from 'express';

import { DocumentsService } from './documents.service';

// Dossier de stockage des fichiers
const uploadDir = join(
  process.cwd(),
  'uploads',
  'documents',
);

// Création automatique du dossier
if (!existsSync(uploadDir)) {
  mkdirSync(uploadDir, { recursive: true });
}

@Controller('documents')
export class DocumentsController {
  constructor(
    private readonly documentsService: DocumentsService,
  ) {}

  // Afficher tous les documents
  @Get()
  findAll() {
    return this.documentsService.findAll();
  }

  // Prévisualiser un document
@Get(':id/voir')
async preview(
  @Param('id', ParseIntPipe) id: number,
  @Res({ passthrough: true }) res: Response,
): Promise<StreamableFile> {
  const document = await this.documentsService.findOne(id);

  const filePath = join(uploadDir, document.chemin_fichier);

  if (!existsSync(filePath)) {
    throw new BadRequestException(
      'Fichier introuvable sur le serveur',
    );
  }

  const { createReadStream } = await import('fs');

  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': `inline; filename="${encodeURIComponent(document.nom_document)}"`,
  });

  return new StreamableFile(createReadStream(filePath));
}

  // Télécharger un document
  @Get(':id/telecharger')
  async download(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    const document =
      await this.documentsService.findOne(id);

    const filePath = join(
      uploadDir,
      document.chemin_fichier,
    );

    if (!existsSync(filePath)) {
      throw new BadRequestException(
        'Fichier introuvable sur le serveur',
      );
    }

    return res.download(
      filePath,
      document.nom_document,
    );
  }

  // Ajouter un document
  @Post()
  @UseInterceptors(
    FileInterceptor('fichier', {
      storage: diskStorage({
        destination: uploadDir,

        filename: (req, file, callback) => {
          const uniqueName =
            `${Date.now()}-${Math.round(Math.random() * 1e9)}` +
            extname(file.originalname);

          callback(null, uniqueName);
        },
      }),

      limits: {
        fileSize: 5 * 1024 * 1024,
      },

      fileFilter: (req, file, callback) => {
        const allowed = [
          'application/pdf',
          'image/jpeg',
          'image/png',
        ];

        if (allowed.includes(file.mimetype)) {
          callback(null, true);
        } else {
          callback(
            new Error(
              'Formats acceptés : PDF, JPG et PNG',
            ),
            false,
          );
        }
      },
    }),
  )
  create(
    @Body() data: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.documentsService.create(data, file);
  }

  // Supprimer un document
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.documentsService.remove(id);
  }
}