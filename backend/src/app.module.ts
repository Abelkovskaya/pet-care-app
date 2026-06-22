import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PetsModule } from './pets/pets.module';

@Module({
  imports: [
    // ConfigModule читает переменные из .env и делает их доступными
    // через ConfigService во всём приложении.
    // isGlobal: true — не нужно импортировать в каждый модуль отдельно.
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // TypeOrmModule.forRootAsync — подключение к БД.
    // "Async" потому что настройки берём из ConfigService (т.е. из .env),
    // а не хардкодим прямо здесь.
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.get<string>('DATABASE_URL'),

        // entities — список всех таблиц (мы будем добавлять их по мере работы)
        entities: [__dirname + '/**/*.entity{.ts,.js}'],

        // synchronize: true — TypeORM сам создаёт/обновляет таблицы в БД
        // по нашим entity-классам. Удобно в разработке, но в продакшене
        // это нужно выключить и использовать миграции.
        synchronize: true,
      }),
    }),
    PetsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
