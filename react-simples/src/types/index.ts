export interface User {
    id: string
    email: string
    name: string
    avatar?: string
}

export interface AuthResponse {
    user: User
    token: string
}

export interface LoginPayload {
    email: string
    password: string
}

export interface Post {
    userId: number
    id: number
    title: string
    body: string
}

export interface ApiResponse<T> {
    success: boolean
    data?: T
    error?: string
    message?: string
}

export interface AuthContextType {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    isLoading: boolean
    error: string | null
    login: (email: string, password: string) => Promise<void>
    logout: () => void
    clearError: () => void
}
