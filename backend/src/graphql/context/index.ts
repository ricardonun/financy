import { ExpressContextFunctionArgument } from "@as-integrations/express5"
import { JwtPayload } from "jsonwebtoken"
import { verifyJwt } from "../../utils/jwt"

export type GraphQLContext = {
  user: string | undefined
  token: string | undefined
  req: ExpressContextFunctionArgument["req"]
  res: ExpressContextFunctionArgument["res"]
}

export const buildContext = async ({
  req,
  res,
}: ExpressContextFunctionArgument): Promise<GraphQLContext> => {
  const authHeader = req.headers["authorization"]
  let user: string | undefined
  let token: string | undefined

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.substring(7, authHeader.length)

    try {
      const payload = verifyJwt(token) as JwtPayload
      user = payload.id
    } catch (error) {
      console.error("Erro ao verificar token JWT:", error)
    }

    return { user, token, req, res }
  }
}
