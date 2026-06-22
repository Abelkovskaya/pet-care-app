import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pet } from './pet.entity';

// @Injectable() — говорит NestJS что этот класс можно "инжектировать"
// (передавать как зависимость) в другие классы. Например, в контроллер.
@Injectable()
export class PetsService {
  constructor(
    // Repository<Pet> — это объект TypeORM для работы с таблицей Pet.
    // Через него делаем все операции с БД: найти, создать, удалить и т.д.
    // @InjectRepository(Pet) — говорит NestJS какой именно репозиторий нужен.
    @InjectRepository(Pet)
    private repository: Repository<Pet>,
  ) {}

  // Получить всех питомцев
  findAll(): Promise<Pet[]> {
    return this.repository.find();
  }

  // Получить одного питомца по ID
  async findOne(id: number): Promise<Pet> {
    const pet = await this.repository.findOneBy({ id });

    // Если питомец не найден — выбрасываем ошибку 404.
    // NestJS сам превратит её в правильный HTTP-ответ.
    if (!pet) throw new NotFoundException(`Питомец с id ${id} не найден`);

    return pet;
  }

  // Создать нового питомца
  // Partial<Pet> означает "объект с полями Pet, но не все обязательны"
  async create(data: Partial<Pet>): Promise<Pet> {
    const pet = this.repository.create(data); // создаём объект в памяти
    return this.repository.save(pet);         // сохраняем в БД
  }

  // Обновить питомца
  async update(id: number, data: Partial<Pet>): Promise<Pet> {
    await this.findOne(id); // проверяем что питомец существует (иначе 404)
    await this.repository.update(id, data);
    return this.findOne(id); // возвращаем обновлённого питомца
  }

  // Удалить питомца
  async remove(id: number): Promise<void> {
    await this.findOne(id); // проверяем что питомец существует (иначе 404)
    await this.repository.delete(id);
  }
}
