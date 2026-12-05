
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { AgentContractuel } from '../agents-contractuels/agent-contractuel.entity';

@Entity('contrats')
export class Contrat {
  @PrimaryGeneratedColumn()
  id_contrat: number;

  @Column({ unique: true, length: 100 })
  numero_contrat: string;

  @Column()
  id_agent: number;

  @Column({ length: 100 })
  type_contrat: string;

  @Column({ length: 150, nullable: true })
  fonction_contrat: string;

  @Column({ type: 'date' })
  date_debut: Date;

  @Column({ type: 'date', nullable: true })
  date_fin: Date;

  @Column({ length: 100, nullable: true })
  duree: string;

  @Column({
    type: 'enum',
    enum: [
      'EN_PREPARATION',
      'ACTIF',
      'TERMINE',
      'RENOUVELÉ',
    ],
    default: 'EN_PREPARATION',
  })
  statut_contrat: string;

  @Column({ nullable: true })
  id_contrat_precedent: number;

  @Column({ type: 'text', nullable: true })
  observations: string;

  @Column({ length: 255, nullable: true })
  fichier_signe: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  date_creation: Date;

  @ManyToOne(() => AgentContractuel, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'id_agent' })
  agent: AgentContractuel;
}
