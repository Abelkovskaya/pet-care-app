import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { Pet } from './pet.entity';
import { PetsService } from './pets.service';

// @Controller('pets') — все маршруты этого класса начинаются с /pets
@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  // GET /pets — получить всех питомцев
  @Get()
  findAll(): Promise<Pet[]> {
    return this.petsService.findAll();
  }

  // GET /pets/42 — получить питомца по ID
  // @Param('id') достаёт "42" из URL и кладёт в переменную id.
  // +id — преобразует строку "42" в число 42 (URL всегда строки).
  @Get(':id')
  findOne(@Param('id') id: string): Promise<Pet> {
    return this.petsService.findOne(+id);
  }

  // POST /pets — создать питомца
  // @Body() достаёт тело запроса (JSON который прислал клиент).
  @Post()
  create(@Body() data: Partial<Pet>): Promise<Pet> {
    return this.petsService.create(data);
  }

  // PATCH /pets/42 — обновить питомца (только переданные поля)
  @Patch(':id')
  update(@Param('id') id: string, @Body() data: Partial<Pet>): Promise<Pet> {
    return this.petsService.update(+id, data);
  }

  // DELETE /pets/42 — удалить питомца
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.petsService.remove(+id);
  }
}
