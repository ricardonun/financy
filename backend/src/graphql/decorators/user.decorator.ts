import { createParameterDecorator, ResolverData } from "type-graphql"
import { GraphQLContext } from "../context"
import { prisma } from "../../../prisma/prisma"
import { User } from "@prisma/client"

export const GqlUser = () => {
  return createParameterDecorator(
    async ({ context }: ResolverData<GraphQLContext>): Promise<User | null> => {
      if (!context?.user) return null

      try {
        const user = await prisma.user.findUnique({
          where: {
            id: context.user,
          },
        })

        if (!user) throw new Error("Usuário não encontrado")

        return user
      } catch (error) {
        console.error("Erro ao instaciar gqlUser:", error)
        throw new Error("Usuário não autenticado", { cause: error })
      }
    },
  )
}
