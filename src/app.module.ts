import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { IngestionModule } from './ingestion/ingestion.module';
import { AnalyticsModule } from './analytics/analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'energy_user',
      password: 'energy_pass',
      database: 'energy_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    IngestionModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
