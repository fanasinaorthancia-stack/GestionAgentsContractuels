import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('situations_administratives')
export class SituationAdministrative {
  @PrimaryGeneratedColumn()
  id_situation: number;

  @Column({ type: 'int' })
  id_agent: number;

  @Column({ type: 'varchar', length: 100 })
  type_situation: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'date', nullable: true })
  date_debut: string | null;

  @Column({ type: 'date', nullable: true })
  date_fin: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  reference_document: string | null;

  @Column({ type: 'text', nullable: true })
  observations: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  date_creation: Date;
}