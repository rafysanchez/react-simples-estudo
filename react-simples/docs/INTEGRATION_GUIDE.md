/\*
GUIA: Como integrar com uma API real e adicionar refresh token

Este arquivo mostra como estruturar o projeto para usar em produção.
\*/

// ============================================================
// 1. ATUALIZAR TYPES
// ============================================================

/\*
export interface LoginResponse {
access_token: string
refresh_token: string
user: User
expires_in: number
}

export interface RefreshTokenPayload {
refresh_token: string
}
\*/

// ============================================================
// 2. ATUALIZAR CONSTANTS
// ============================================================

/\*
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.example.com'

export const AUTH_ENDPOINTS = {
LOGIN: '/auth/login',
REFRESH: '/auth/refresh',
LOGOUT: '/auth/logout',
PROFILE: '/auth/me',
}
\*/

// ============================================================
// 3. ATUALIZAR STORAGE PARA GUARDAR REFRESH TOKEN
// ============================================================

/\*
export const storage = {
// ... existentes ...

setRefreshToken: (token: string): void => {
localStorage.setItem('auth_refresh_token', token)
},

getRefreshToken: (): string | null => {
return localStorage.getItem('auth_refresh_token')
},
}
\*/

// ============================================================
// 4. ATUALIZAR API SERVICE COM INTERCEPTOR DE 401
// ============================================================

/\*
class ApiService {
// ... existentes ...

private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
// Se 401 (não autenticado), tentar refresh token
if (response.status === 401) {
const refreshed = await this.refreshToken()
if (!refreshed) {
// Logout e redirecionar para login
window.dispatchEvent(new CustomEvent('auth-expired'))
return { success: false, error: 'Sessão expirada' }
}
// Retry da requisição original
// return this.retry(...)
}

    // ... resto da lógica ...

}

private async refreshToken(): Promise<boolean> {
try {
const refreshToken = storage.getRefreshToken()
if (!refreshToken) return false

      const response = await fetch(`${this.baseUrl}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken })
      })

      if (!response.ok) return false

      const data = await response.json()
      storage.setToken(data.access_token)
      storage.setRefreshToken(data.refresh_token)

      return true
    } catch {
      return false
    }

}
}
\*/

// ============================================================
// 5. ATUALIZAR AUTH SERVICE
// ============================================================

/\*
export const authService = {
async login(payload: LoginPayload): Promise<AuthResponse> {
const response = await apiService.post<LoginResponse>(
'/auth/login',
payload,
false // sem autenticação
)

    if (!response.success || !response.data) {
      throw new Error(response.error || 'Erro ao fazer login')
    }

    return {
      user: response.data.user,
      token: response.data.access_token
    }

},

async logout(): Promise<void> {
try {
await apiService.post('/auth/logout', {}, true)
} catch (error) {
console.error('Erro ao fazer logout:', error)
}
},

async getProfile(): Promise<User> {
const response = await apiService.get<User>('/auth/me', true)
if (!response.success || !response.data) {
throw new Error('Erro ao carregar perfil')
}
return response.data
}
}
\*/

// ============================================================
// 6. ATUALIZAR AUTH CONTEXT COM REFRESH TOKEN
// ============================================================

/\*
export function AuthProvider({ children }: AuthProviderProps) {
// ... estado existente ...

// Restaurar sessão ao inicializar
useEffect(() => {
const initializeAuth = async () => {
const token = storage.getToken()
const user = storage.getUser()

      if (token && user) {
        try {
          // Validar se token ainda é válido chamando endpoint
          const profile = await authService.getProfile()
          setUser(profile)
          setToken(token)
        } catch (error) {
          // Token expirado, tentar refresh
          const refreshToken = storage.getRefreshToken()
          if (refreshToken) {
            try {
              const newResponse = await authService.refreshLogin(refreshToken)
              setUser(newResponse.user)
              setToken(newResponse.token)
            } catch {
              // Refresh falhou, fazer logout
              storage.clear()
            }
          } else {
            storage.clear()
          }
        }
      }

      setIsLoading(false)
    }

    initializeAuth()

}, [])

// ... resto ...
}
\*/

// ============================================================
// 7. LISTENER PARA AUTH EXPIRADA
// ============================================================

/_
// Em App.tsx ou main.tsx
window.addEventListener('auth-expired', () => {
// Logout automático
// Notificar usuário
// Redirecionar para login
})
_/

// ============================================================
// ESTRUTURA DE EXEMPLO DE RESPOSTA DA API REAL
// ============================================================

/\*
POST /auth/login
Request:
{
"email": "user@example.com",
"password": "password123"
}

Response (200):
{
"success": true,
"data": {
"access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
"refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
"user": {
"id": "123",
"email": "user@example.com",
"name": "João Silva",
"avatar": "https://..."
},
"expires_in": 3600
}
}

Response (401):
{
"success": false,
"error": "Email ou senha inválidos"
}
\*/

export const INTEGRATION_GUIDE = 'Leia este arquivo para integrar com API real'
