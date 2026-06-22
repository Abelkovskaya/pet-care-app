import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pet } from './pet.entity';
import { PetsController } from './pets.controller';
import { PetsService } from './pets.service';

@Module({
  // TypeOrmModule.forFeature([Pet]) — регистрирует Repository<Pet>,
  // чтобы его можно было инжектировать в PetsService через @InjectRepository(Pet)
  imports: [TypeOrmModule.forFeature([Pet])],
  controllers: [PetsController],
  providers: [PetsService],
})
export class PetsModule {}
