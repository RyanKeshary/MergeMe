import { DefaultSession, DefaultUser } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      isProfileComplete?: boolean
      isFoundingMember?: boolean
    } & DefaultSession['user']
  }

  interface User extends DefaultUser {
    id: string
    isProfileComplete?: boolean
    isFoundingMember?: boolean
  }
}
