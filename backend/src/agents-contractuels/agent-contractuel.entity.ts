
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('agents_contractuels')
export class AgentContractuel {
  @PrimaryGeneratedColumn({ name: 'id_agent' })
  id_agent!: number;

  @Column({ type: 'varchar', length: 50 })
  matricule!: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  cin!: string | null;

  @Column({ type: 'varchar', length: 100 })
  nom!: string;

  @Column({ type: 'varchar', length: 150 })
  prenom!: string;

  @Column({ type: 'enum', enum: ['M', 'F'], nullable: true })
  sexe!: 'M' | 'F' | null;

  @Column({ type: 'date', nullable: true })
  date_naissance!: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  lieu_naissance!: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  adresse!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  telephone!: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  email!: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  niveau!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  statut!: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  fonction!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  corps!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  categorie!: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  specialite!: string | null;

  @Column({ type: 'date', nullable: true })
  date_recrutement!: string | null;

  @Column({ type: 'int', nullable: true })
  id_zap!: number | null;

  @Column({ type: 'int', nullable: true })
  id_etablissement!: number | null;

  @Column({ type: 'text', nullable: true })
  observation!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  actif!: number;

  @CreateDateColumn({ type: 'timestamp' })
  date_creation!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  date_modification!: Date;
}
