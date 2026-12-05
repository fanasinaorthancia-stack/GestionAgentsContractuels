import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum RoleUtilisateur {
  ADMIN = 'ADMIN',
  RESPONSABLE_RH = 'RESPONSABLE_RH',
  CONSULTATION = 'CONSULTATION',
}

@Entity('utilisateurs')
export class Utilisateur {
  @PrimaryGeneratedColumn()
  id_utilisateur: number;

  @Column({ type: 'varchar', length: 100 })
  nom: string;

  @Column({ type: 'varchar', length: 100 })
  prenom: string;

  @Column({ type: 'varchar', length: 150, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, select: false })
  mot_de_passe: string;

  @Column({
    type: 'enum',
    enum: RoleUtilisateur,
    default: RoleUtilisateur.CONSULTATION,
  })
  role: RoleUtilisateur;

  @Column({ type: 'tinyint', default: 1 })
  actif: number;

  @CreateDateColumn({ type: 'timestamp' })
  date_creation: Date;
}