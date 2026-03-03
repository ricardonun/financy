import { User } from "@prisma/client"
import { prisma } from "../../prisma/prisma"
import { LoginInput, RegisterInput } from "../dtos/input/auth.input"
import { comparePassword, hashPassword } from "../utils/hash"
import { signJwt } from "../utils/jwt"

export class AuthService {
  async login(data: LoginInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    })
    if (!existingUser) throw new Error("Usuário não encontrado!")

    const compare = await comparePassword(data.password, existingUser.password)
    if (!compare) throw new Error("Senha inválida!")

    return this.generateToken(existingUser)
  }

  async register(data: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    })

    if (existingUser) throw new Error("Email já cadastrado!")

    const hash = await hashPassword(data.password)

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hash,
      },
    })

    return this.generateToken(user)
  }

  generateToken(user: User) {
    const token = signJwt({ id: user.id, email: user.email }, "15m")
    const refreshToken = signJwt({ id: user.id, email: user.email }, "15m")
    return { token, refreshToken, user }
  }
}
