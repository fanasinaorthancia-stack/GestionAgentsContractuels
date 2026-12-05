import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('documents')
export class Document {
  @PrimaryGeneratedColumn({ name: 'id_document' })
  id_document: number;

  @Column({ name: 'id_agent', type: 'int' })
  id_agent: number;

  @Column({ name: 'type_document', length: 100 })
  type_document: string;

  @Column({ name: 'nom_document', length: 200 })
  nom_document: string;

  @Column({ name: 'chemin_fichier', length: 255 })
  chemin_fichier: string;

  @Column({
    name: 'date_document',
    type: 'date',
    nullable: true,
  })
  date_document: string | null;

  @Column({
    name: 'description',
    type: 'text',
    nullable: true,
  })
  description: string | null;

  @Column({
    name: 'id_utilisateur',
    type: 'int',
    nullable: true,
  })
  id_utilisateur: number | null;

  @CreateDateColumn({
    name: 'date_ajout',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  date_ajout: Date;
}