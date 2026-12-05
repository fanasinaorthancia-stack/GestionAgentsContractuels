
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('diplomes')
export class Diplome {
  @PrimaryGeneratedColumn({ name: 'id_diplome' })
  id_diplome: number;

  @Column({ name: 'id_agent', type: 'int' })
  id_agent: number;

  @Column({ name: 'intitule_diplome', type: 'varchar', length: 200 })
  intitule_diplome: string;

  @Column({
    name: 'etablissement_formation',
    type: 'varchar',
    length: 200,
    nullable: true,
  })
  etablissement_formation: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  specialite: string | null;

  @Column({ name: 'annee_obtention', type: 'year', nullable: true })
  annee_obtention: number | null;

  @Column({
    name: 'fichier_justificatif',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  fichier_justificatif: string | null;

  @CreateDateColumn({ name: 'date_creation' })
  date_creation: Date;
}
