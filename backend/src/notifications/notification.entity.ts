import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  id_notification: number;

  @Column({ type: 'int', nullable: true })
  id_utilisateur: number | null;

  @Column({ type: 'varchar', length: 200 })
  titre: string;

  @Column({ type: 'text' })
  message: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  type_notification: string | null;

  @Column({ type: 'tinyint', default: 0 })
  lue: number;

  @CreateDateColumn({ type: 'timestamp' })
  date_notification: Date;
}