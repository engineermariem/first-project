import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { Category } from './entities/category.entity.js';

@Injectable()
export class CategoryService {
  private categories: Category[] = [];

  create(createCategoryDto: CreateCategoryDto) {
    const newCategory: Category = {
      id: this.categories.reduce((maxId, category) => Math.max(maxId, category.id), 0) + 1,
      name: createCategoryDto.name,
      description: createCategoryDto.description,
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  findAll() {
    return this.categories;
  }

  findOne(id: number) {
    const category = this.categories.find((item) => item.id === id);
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }
    return category;
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = this.findOne(id);
    Object.assign(category, updateCategoryDto);
    return category;
  }

  remove(id: number) {
    const category = this.findOne(id);
    this.categories = this.categories.filter((item) => item.id !== id);
    return category;
  }
}
