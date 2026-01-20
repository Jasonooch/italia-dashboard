import { cookies } from 'next/headers'
import { getMe } from './api-client'
import type { User } from '@/types/forms'

const TOKEN_COOKIE_NAME = 'payload-token'

export async function getSession(): Promise<{ user: User; token: string } | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_COOKIE_NAME)?.value

  if (!token) {
    return null
  }

  try {
    const { user } = await getMe(token)
    if (!user) {
      return null
    }
    return { user, token }
  } catch {
    return null
  }
}

export async function getToken(): Promise<string | null> {
  const cookieStore = await cookies()
  return cookieStore.get(TOKEN_COOKIE_NAME)?.value || null
}
