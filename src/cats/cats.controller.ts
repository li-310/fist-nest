import { Controller, Get, Query, Param, Post, Body } from '@nestjs/common';
import { CreateCatDto } from './create-cat.dto';
import { CatsService } from './cats.service';

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  @Get()
  async findAll() {
    return this.catsService.findAll();
  }

  @Get('breed/*')
  findBreed(@Query() queryObjects, @Param() params): string {
    console.log(queryObjects, params);
    return 'This is findBreed';
  }

  @Post('create')
  async create(@Body() createCatDto: CreateCatDto) {
    await this.catsService.create(createCatDto);
    return '添加成功';
  }

  @Get(':id')
  async queryCatById(@Param('id') id: string) {
    return this.catsService.findById(Number(id));
  }
}
