import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateCatDto } from './create-cat.dto';

@Injectable()
export class CatsService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(cat: CreateCatDto) {
    const [row] = await this.databaseService.query(
      'INSERT INTO cats (name, age, breed) VALUES ($1, $2, $3) RETURNING *',
      [cat.name, cat.age, cat.breed],
    );
    return row;
  }

  async findAll() {
    return this.databaseService.query('SELECT * FROM cats');
  }

  async findById(id: number) {
    const [row] = await this.databaseService.query(
      'SELECT * FROM cats WHERE id = $1',
      [id],
    );
    return row;
  }
}
