import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { UtilisateursService } from './utilisateurs.service';
import { Utilisateur } from './utilisateur.entity';

@Controller('utilisateurs')
export class UtilisateursController {
  constructor(
    private readonly utilisateursService: UtilisateursService,
  ) {}

  // Afficher tous les utilisateurs
  @Get()
  findAll(): Promise<Utilisateur[]> {
    return this.utilisateursService.findAll();
  }

  // Afficher un utilisateur par ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.utilisateursService.findOne(id);
  }

  // Ajouter un utilisateur
  @Post()
  create(@Body() data: Partial<Utilisateur>) {
    return this.utilisateursService.create(data);
  }

  // Modifier un utilisateur
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Utilisateur>,
  ) {
    return this.utilisateursService.update(id, data);
  }

  // Supprimer un utilisateur
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.utilisateursService.remove(id);
  }
}