import { apiService } from './apiService'
import { ApiResponse, AuthResponse, LoginPayload, Post } from '../types'

function unwrapResponse<T>(response: ApiResponse<T>, fallbackMessage: string): T {
    if (response.success && response.data !== undefined) {
        return response.data
    }

    throw new Error(response.error || response.message || fallbackMessage)
}

export const authService = {
    async login(payload: LoginPayload): Promise<AuthResponse> {
        // Simulação de login com API
        // Em produção, isso chamaria um endpoint real
        // Exemplo: POST /auth/login
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simular erro se email for inválido
                if (!payload.email.includes('@')) {
                    reject(new Error('Email inválido'))
                    return
                }

                // Simular resposta com sucesso
                resolve({
                    user: {
                        id: '1',
                        name: payload.email.split('@')[0],
                        email: payload.email,
                        avatar: `https://i.pravatar.cc/150?u=${payload.email}`,
                    },
                    token: `token_${Date.now()}_${Math.random().toString(36).substring(7)}`,
                })
            }, 1000)
        })
    },

    async fetchUserProfile(userId: string): Promise<unknown> {
        // Exemplo de chamada autenticada
        // GET /users/:id
        const response = await apiService.get(`/users/${userId}`, true)
        return unwrapResponse(response, 'Erro ao carregar perfil do usuário.')
    },

    async fetchUserPosts(userId: string): Promise<Post[]> {
        // Exemplo de chamada autenticada
        // GET /posts?userId=:id
        const response = await apiService.get<Post[]>(`/posts?userId=${userId}`, true)
        return unwrapResponse(response, 'Erro ao carregar posts do usuário.')
    },
}
