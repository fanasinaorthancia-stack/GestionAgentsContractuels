import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import {
  Utilisateur,
  RoleUtilisateur,
} from './utilisateur.entity';

@Injectable()
export class UtilisateursService {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly utilisateurRepository: Repository<Utilisateur>,
  ) {}

  // Retirer le mot de passe avant de retourner les données
  private sansMotDePasse(
    utilisateur: Utilisateur,
  ): Omit<Utilisateur, 'mot_de_passe'> {
    const resultat: Partial<Utilisateur> = { ...utilisateur };

    delete resultat.mot_de_passe;

    return resultat as Omit<Utilisateur, 'mot_de_passe'>;
  }

  // Afficher tous les utilisateurs
  async findAll(): Promise<Utilisateur[]> {
    return this.utilisateurRepository.find({
      order: {
        date_creation: 'DESC',
      },
    });
  }

  // Chercher un utilisateur par ID
  async findOne(id: number): Promise<Utilisateur> {
    const utilisateur = await this.utilisateurRepository.findOne({
      where: { id_utilisateur: id },
    });

    if (!utilisateur) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    return utilisateur;
  }

  // Ajouter un utilisateur
  async create(
    data: Partial<Utilisateur>,
  ): Promise<Omit<Utilisateur, 'mot_de_passe'>> {
    if (!data.mot_de_passe) {
      throw new BadRequestException(
        'Le mot de passe est obligatoire',
      );
    }

    const utilisateur = this.utilisateurRepository.create({
      nom: data.nom,
      prenom: data.prenom,
      email: data.email,
      mot_de_passe: await bcrypt.hash(data.mot_de_passe, 10),
      role: data.role || RoleUtilisateur.CONSULTATION,
      actif: data.actif ?? 1,
    });

    const saved = await this.utilisateurRepository.save(utilisateur);

    return this.sansMotDePasse(saved);
  }

  // Modifier un utilisateur
  async update(
    id: number,
    data: Partial<Utilisateur>,
  ): Promise<Omit<Utilisateur, 'mot_de_passe'>> {
    const utilisateur = await this.findOne(id);

    if (data.nom !== undefined) utilisateur.nom = data.nom;
    if (data.prenom !== undefined) utilisateur.prenom = data.prenom;
    if (data.email !== undefined) utilisateur.email = data.email;
    if (data.role !== undefined) utilisateur.role = data.role;
    if (data.actif !== undefined) utilisateur.actif = data.actif;

    if (data.mot_de_passe) {
      utilisateur.mot_de_passe = await bcrypt.hash(
        data.mot_de_passe,
        10,
      );
    }

    const saved = await this.utilisateurRepository.save(utilisateur);

    return this.sansMotDePasse(saved);
  }

  // Supprimer un utilisateur
  async remove(id: number): Promise<void> {
    const utilisateur = await this.findOne(id);

    await this.utilisateurRepository.remove(utilisateur);
  }
}