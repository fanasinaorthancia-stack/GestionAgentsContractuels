
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Utilisateur } from '../utilisateurs/utilisateur.entity';

@Entity('historique_actions')
export class HistoriqueAction {
  @PrimaryGeneratedColumn()
  id_historique: number;

  @Column({ type: 'int', nullable: true })
  id_utilisateur: number | null;

  @ManyToOne(() => Utilisateur, { nullable: true })
  @JoinColumn({ name: 'id_utilisateur' })
  utilisateur: Utilisateur | null;

  @Column({ type: 'varchar', length: 100 })
  action: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  table_concernee: string | null;

  @Column({ type: 'int', nullable: true })
  id_element: number | null;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'varchar', length: 45, nullable: true })
  adresse_ip: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  date_action: Date;
}
