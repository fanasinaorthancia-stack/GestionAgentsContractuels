import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  Res,
  StreamableFile,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync, createReadStream } from 'fs';
import type { Response } from 'express';
import { DiplomesService } from './diplomes.service';

const uploadDir = join(process.cwd(), 'uploads', 'diplomes');

if (!existsSync(uploadDir)) {
  mkdirSync(uploadDir, { recursive: true });
}

@Controller('diplomes')
export class DiplomesController {
  constructor(private readonly diplomesService: DiplomesService) {}

  @Get()
  findAll() {
    return this.diplomesService.findAll();
  }

  @Get(':id/voir')
  async preview(
    @Param('id', ParseIntPipe) id: number,
    @Res({ passthrough: true }) res: Response,
  ): Promise<StreamableFile> {
    const diplome = await this.diplomesService.findOne(id);

    if (!diplome.fichier_justificatif) {
      throw new BadRequestException('Aucun fichier justificatif.');
    }

    const filePath = join(uploadDir, diplome.fichier_justificatif);

    if (!existsSync(filePath)) {
      throw new BadRequestException('Fichier introuvable.');
    }

    const extension = extname(filePath).toLowerCase();

    const contentType =
      extension === '.pdf'
        ? 'application/pdf'
        : extension === '.png'
          ? 'image/png'
          : 'image/jpeg';

    res.set({
      'Content-Type': contentType,
      'Content-Disposition': `inline; filename="${encodeURIComponent(diplome.fichier_justificatif)}"`,
    });

    return new StreamableFile(createReadStream(filePath));
  }

  @Get(':id/telecharger')
  async download(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    const diplome = await this.diplomesService.findOne(id);

    if (!diplome.fichier_justificatif) {
      throw new BadRequestException('Aucun fichier justificatif.');
    }

    const filePath = join(uploadDir, diplome.fichier_justificatif);

    if (!existsSync(filePath)) {
      throw new BadRequestException('Fichier introuvable.');
    }

    return res.download(filePath, diplome.fichier_justificatif);
  }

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
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (req, file, callback) => {
        const allowed = /\.(pdf|jpg|jpeg|png)$/i.test(file.originalname);

        if (!allowed) {
          return callback(
            new BadRequestException('Formats autorisés : PDF, JPG, PNG.'),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  create(
    @Body() body: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.diplomesService.create(body, file);
  }

  @Put(':id')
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
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (req, file, callback) => {
        const allowed = /\.(pdf|jpg|jpeg|png)$/i.test(file.originalname);

        if (!allowed) {
          return callback(
            new BadRequestException('Formats autorisés : PDF, JPG, PNG.'),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.diplomesService.update(id, body, file);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.diplomesService.remove(id);
  }
}