import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { NotificationsService } from './notifications.service';
import { Notification } from './notification.entity';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly notificationsService: NotificationsService,
  ) {}

  // Afficher toutes les notifications
  @Get()
  findAll(): Promise<Notification[]> {
    return this.notificationsService.findAll();
  }

  // Afficher une notification
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.notificationsService.findOne(id);
  }

  // Ajouter
  @Post()
  create(@Body() data: Partial<Notification>) {
    return this.notificationsService.create(data);
  }

  // Modifier
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Notification>,
  ) {
    return this.notificationsService.update(id, data);
  }

  // Supprimer
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.notificationsService.remove(id);
  }
}