
import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import {
  Utilisateur,
  RoleUtilisateur,
} from '../utilisateurs/utilisateur.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly utilisateurRepository: Repository<Utilisateur>,

    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, mot_de_passe: string) {
    if (!email || !mot_de_passe) {
      throw new BadRequestException(
        'Email et mot de passe obligatoires',
      );
    }

    const utilisateur = await this.utilisateurRepository.findOne({
      where: { email },
      select: {
        id_utilisateur: true,
        nom: true,
        prenom: true,
        email: true,
        mot_de_passe: true,
        role: true,
        actif: true,
      },
    });

    if (!utilisateur) {
      throw new UnauthorizedException(
        'Email ou mot de passe incorrect',
      );
    }

    const motDePasseCorrect = await bcrypt.compare(
      mot_de_passe,
      utilisateur.mot_de_passe,
    );

    if (!motDePasseCorrect) {
      throw new UnauthorizedException(
        'Email ou mot de passe incorrect',
      );
    }

    if (Number(utilisateur.actif) !== 1) {
      throw new UnauthorizedException(
        'Ce compte est désactivé',
      );
    }

    const payload = {
      sub: utilisateur.id_utilisateur,
      email: utilisateur.email,
      role: utilisateur.role,
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
      access_token,
      utilisateur: {
        id_utilisateur: utilisateur.id_utilisateur,
        nom: utilisateur.nom,
        prenom: utilisateur.prenom,
        email: utilisateur.email,
        role: utilisateur.role,
      },
    };
  }

  async register(
    nom: string,
    prenom: string,
    email: string,
    mot_de_passe: string,
  ) {
    if (
      !nom?.trim() ||
      !prenom?.trim() ||
      !email?.trim() ||
      !mot_de_passe
    ) {
      throw new BadRequestException(
        'Tous les champs sont obligatoires',
      );
    }

    if (mot_de_passe.length < 8) {
      throw new BadRequestException(
        'Le mot de passe doit contenir au moins 8 caractères',
      );
    }

    const emailNormalise = email.trim().toLowerCase();

    const existant = await this.utilisateurRepository.findOne({
      where: { email: emailNormalise },
    });

    if (existant) {
      throw new ConflictException(
        'Cette adresse email est déjà utilisée',
      );
    }

    const nouvelUtilisateur = this.utilisateurRepository.create({
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: emailNormalise,
      mot_de_passe: await bcrypt.hash(mot_de_passe, 10),
      role: RoleUtilisateur.CONSULTATION,
      actif: 0,
    });

    const utilisateurEnregistre =
      await this.utilisateurRepository.save(nouvelUtilisateur);

    return {
      message:
        'Demande de création de compte envoyée. En attente de validation par un administrateur.',
      utilisateur: {
        id_utilisateur: utilisateurEnregistre.id_utilisateur,
        nom: utilisateurEnregistre.nom,
        prenom: utilisateurEnregistre.prenom,
        email: utilisateurEnregistre.email,
        role: utilisateurEnregistre.role,
        actif: utilisateurEnregistre.actif,
      },
    };
  }
}
