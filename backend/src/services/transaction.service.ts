import { prisma } from "../../prisma/prisma"
import {
  TransactionInput,
  UpdateTransactionInput,
} from "../dtos/input/transaction.input"
import { TransactionModel } from "../models/transaction.model"

export class TransactionService {
  async createTransaction(
    categoryId: string,
    userId: string,
    data: TransactionInput,
  ): Promise<TransactionModel> {
    const findCategory = await prisma.category.findUnique({
      where: { id: categoryId },
    })

    if (!findCategory) throw new Error("Categoria não encontrada.")

    return await prisma.transaction.create({
      data: {
        description: data.description,
        amount: data.amount,
        date: data.date,
        categoryId: categoryId,
        userId: userId,
      },
    })
  }

  async findTransactionsByUserId(userId: string): Promise<TransactionModel[]> {
    return await prisma.transaction.findMany({
      where: { userId: userId },
      orderBy: { createdAt: "desc" },
    })
  }

  async updateTransaction(id: string, data: UpdateTransactionInput) {
    if (!id) throw new Error("Id da transação é obrigatório.")

    const transaction = await prisma.transaction.findUnique({
      where: { id: id },
    })

    if (!transaction) throw new Error("Transação não encontrada.")

    return await prisma.transaction.update({
      where: { id },
      data: {
        description: data.description,
        amount: data.amount,
        date: data.date,
      },
    })
  }

  async deleteTransaction(id: string) {
    if (!id) throw new Error("Id da transação é obrigatório.")

    const transaction = await prisma.transaction.findUnique({
      where: { id: id },
    })

    if (!transaction) throw new Error("Transação não encontrada.")

    return await prisma.transaction.delete({
      where: { id: id },
    })
  }

  async countTransactionByUser(categoryId: string, userId: string) {
    return prisma.transaction.count({
      where: {
        categoryId: categoryId,
        userId: userId,
      },
    })
  }

  async amount(categoryId: string, userId: string) {
    return (
      await prisma.transaction.aggregate({
        _sum: {
          amount: true,
        },
        where: {
          categoryId: categoryId,
          userId: userId,
        },
      })
    )._sum.amount
  }
}
