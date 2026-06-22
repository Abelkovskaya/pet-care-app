import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// @Entity() говорит TypeORM: "этот класс = таблица в БД".
// Таблица будет называться "pet" (автоматически, по имени класса).
@Entity()
export class Pet {
  // Первичный ключ — уникальный ID каждой записи.
  // AUTOINCREMENT: 1, 2, 3... — TypeORM сам проставляет, ты не трогаешь.
  @PrimaryGeneratedColumn()
  id: number;

  // @Column() — обычная колонка в таблице.
  // TypeScript-тип string → TypeORM создаст колонку типа varchar.
  @Column()
  name: string;

  // например: "dog", "cat", "parrot"
  @Column()
  species: string;

  // nullable: true — поле необязательное, в БД может быть NULL
  @Column({ nullable: true })
  breed: string;

  @Column({ nullable: true })
  age: number;
}
