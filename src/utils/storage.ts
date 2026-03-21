import { STORAGE_KEYS } from './constants'
import { User } from '../types'

export const storage = {
    setUser: (user: User): void => {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
    },

    getUser: (): User | null => {
        const user = localStorage.getItem(STORAGE_KEYS.USER)
        return user ? JSON.parse(user) : null
    },

    setToken: (token: string): void => {
        localStorage.setItem(STORAGE_KEYS.TOKEN, token)
    },

    getToken: (): string | null => {
        return localStorage.getItem(STORAGE_KEYS.TOKEN)
    },

    clear: (): void => {
        localStorage.removeItem(STORAGE_KEYS.USER)
        localStorage.removeItem(STORAGE_KEYS.TOKEN)
    },

    hasSession: (): boolean => {
        return !!localStorage.getItem(STORAGE_KEYS.TOKEN)
    },
}
