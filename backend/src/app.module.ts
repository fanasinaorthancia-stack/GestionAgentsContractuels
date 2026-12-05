
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AgentsContractuelsModule } from './agents-contractuels/agents-contractuels.module';
import { ZapsModule } from './zaps/zaps.module';
import { EtablissementsModule } from './etablissements/etablissements.module';
import { ContratsModule } from './contrats/contrats.module';
import { DocumentsModule } from './documents/documents.module';
import { DiplomesModule } from './diplomes/diplomes.module';
import { AffectationsModule } from './affectations/affectations.module';
import { SituationsAdministrativesModule } from './situations-administratives/situations-administratives.module';
import { HistoriqueActionsModule } from './historique-actions/historique-actions.module';
import { NotificationsModule } from './notifications/notifications.module';
import { UtilisateursModule } from './utilisateurs/utilisateurs.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 3306),
      username: process.env.DB_USER ?? 'root',
      password: process.env.DB_PASSWORD ?? '',
      database: process.env.DB_NAME ?? 'gestion_agents_contractuels',
      autoLoadEntities: true,
      synchronize: false,
      extra: { connectionLimit: 3 },
    }),
    AgentsContractuelsModule,
    ZapsModule,
    EtablissementsModule,
    ContratsModule,
    DocumentsModule,
    DiplomesModule,
    AffectationsModule,
    SituationsAdministrativesModule,
    HistoriqueActionsModule,
    NotificationsModule,
    UtilisateursModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
