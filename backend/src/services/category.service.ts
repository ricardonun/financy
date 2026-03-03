import { prisma } from "../../prisma/prisma"
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../dtos/input/category.input"

export class CategoryService {
  async createCategory(data: CreateCategoryInput, authorId: string) {
    return prisma.category.create({
      data: {
        title: data.title,
        description: data.description,
        iconName: data.iconName,
        iconColor: data.iconColor,
        authorId: authorId,
      },
    })
  }

  async updateCategory(id: string, data: UpdateCategoryInput) {
    if (!id) throw new Error("Id da categoria é obrigatório.")

    const category = await prisma.category.findUnique({
      where: { id: id },
    })

    if (!category) throw new Error("Categoria não encontrada.")

    return prisma.category.update({
      where: { id: id },
      data: {
        title: data.title,
        description: data.description,
        iconName: data.iconName,
        iconColor: data.iconColor,
      },
    })
  }

  async findAllCategories() {
    return prisma.category.findMany()
  }

  async findCategoryById(id: string) {
    return prisma.category.findUnique({
      where: { id: id },
    })
  }

  async deleteCategory(id: string) {
    if (!id) throw new Error("Id da categoria é obrigatório.")

    const category = await prisma.category.findUnique({
      where: { id: id },
    })

    if (!category) throw new Error("Categoria não encontrada.")

    return await prisma.category.delete({
      where: { id: id },
    })
  }
}
