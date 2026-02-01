import { compare } from 'bcrypt'

export const verifyPassword = (plain: string, hash: string) => {
  return compare(plain, hash)
}
