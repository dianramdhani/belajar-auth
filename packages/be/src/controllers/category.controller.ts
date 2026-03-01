import { Response, NextFunction } from 'express';
import * as categoryService from '../services/category.service';
import { createCategorySchema, updateCategorySchema } from '../validators';

export async function getCategories(req: any, res: Response, next: NextFunction) {
  try {
    const categories = await categoryService.getCategories();
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
}

export async function getCategoryById(req: any, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const category = await categoryService.getCategoryById(id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
}

export async function createCategory(req: any, res: Response, next: NextFunction) {
  try {
    const data = createCategorySchema.parse(req.body);
    const category = await categoryService.createCategory(data);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
}

export async function updateCategory(req: any, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = updateCategorySchema.parse(req.body);
    const category = await categoryService.updateCategory(id, data);
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
}

export async function deleteCategory(req: any, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await categoryService.deleteCategory(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
