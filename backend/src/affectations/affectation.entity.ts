
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('affectations')
export class Affectation {
  @PrimaryGeneratedColumn()
  id_affectation: number;

  @Column({ type: 'int' })
  id_agent: number;

  @Column({ type: 'int', nullable: true })
  id_zap: number | null;

  @Column({ type: 'int', nullable: true })
  id_etablissement: number | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  fonction_affectee: string | null;

  @Column({ type: 'date' })
  date_debut: string;

  @Column({ type: 'date', nullable: true })
  date_fin: string | null;

  @Column({ type: 'text', nullable: true })
  motif: string | null;

  @Column({ type: 'tinyint', default: 1 })
  affectation_actuelle: number;

  @CreateDateColumn({ type: 'timestamp' })
  date_creation: Date;
}
