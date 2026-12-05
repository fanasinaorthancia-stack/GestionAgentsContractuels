
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('etablissements')
export class Etablissement {
  @PrimaryGeneratedColumn({ name: 'id_etablissement' })
  id_etablissement!: number;

  @Column({ type: 'varchar', length: 30, nullable: true })
  numero!: string | null;

  @Column({ type: 'varchar', length: 50, unique: true })
  code_etablissement!: string;

  @Column({ type: 'varchar', length: 200 })
  nom_etablissement!: string;

  @Column({ type: 'int' })
  id_zap!: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  adresse!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  actif!: number;

  @CreateDateColumn({ type: 'timestamp' })
  date_creation!: Date;
}
