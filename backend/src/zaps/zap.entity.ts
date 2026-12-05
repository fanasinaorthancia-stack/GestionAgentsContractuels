
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('zaps')
export class Zap {
  @PrimaryGeneratedColumn({ name: 'id_zap' })
  id_zap!: number;

  @Column({ type: 'varchar', length: 30, unique: true })
  code_zap!: string;

  @Column({ type: 'varchar', length: 150 })
  nom_zap!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  actif!: number;

  @CreateDateColumn({ type: 'timestamp' })
  date_creation!: Date;
}
