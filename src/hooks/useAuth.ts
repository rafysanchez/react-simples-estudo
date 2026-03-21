import { useContext } from 'react'
import { AuthContext } from '../contexts/auth-context'
import { AuthContextType } from '../types'

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext)

    if (context === undefined) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider')
    }

    return context
}
