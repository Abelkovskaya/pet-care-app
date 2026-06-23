import { AfterLoad, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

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

  @Column({ type: 'date', nullable: true })
  birthDate: Date;

  // Не хранится в БД — вычисляется автоматически после загрузки из БД
  age: number | null;

  @AfterLoad()
  calculateAge() {
    if (!this.birthDate) {
      this.age = null;
      return;
    }
    const today = new Date();
    const birth = new Date(this.birthDate);
    this.age = today.getFullYear() - birth.getFullYear();
  }

  // boolean — в БД создаст колонку типа bool (true/false)
  // default: false — если не указать, считается не чипирован
  @Column({ default: false })
  chipped: boolean;

  // nullable: true — номер чипа необязателен (только если chipped = true)
  @Column({ nullable: true })
  chipNumber: string;

  // boolean — в БД создаст колонку типа bool (true/false)
  // default: false — если не указать, считается не стерилизован
  @Column({ default: false })
  sterilized: boolean;
}
