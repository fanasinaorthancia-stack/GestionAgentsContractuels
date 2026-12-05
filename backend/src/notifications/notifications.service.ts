import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './notification.entity';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
  ) {}

  // Afficher toutes les notifications
  async findAll(): Promise<Notification[]> {
    return this.notificationRepository.find({
      order: {
        date_notification: 'DESC',
      },
    });
  }

  // Afficher une notification
  async findOne(id: number): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id_notification: id },
    });

    if (!notification) {
      throw new NotFoundException('Notification introuvable');
    }

    return notification;
  }

  // Ajouter
  async create(data: Partial<Notification>): Promise<Notification> {
    const notification = this.notificationRepository.create(data);
    return this.notificationRepository.save(notification);
  }

  // Modifier
  async update(
    id: number,
    data: Partial<Notification>,
  ): Promise<Notification> {
    const notification = await this.findOne(id);

    Object.assign(notification, data);

    return this.notificationRepository.save(notification);
  }

  // Supprimer
  async remove(id: number): Promise<void> {
    const notification = await this.findOne(id);
    await this.notificationRepository.remove(notification);
  }
}