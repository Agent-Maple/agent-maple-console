import { useEffect, useRef } from 'react'

const defaultLoadCurrentUser = async () => {
    return async () => {
        throw new Error('no session')
    }
}

export default function useStaleSessionGuard({
    loading,
    user,
    logout,
    loadCurrentUser = defaultLoadCurrentUser,
    enabled = true,
}) {
    const hasCheckedRef = useRef(false)
    const inFlightRef = useRef(false)

    useEffect(() => {
        if (!enabled) {
            return
        }

        if (loading || user) {
            hasCheckedRef.current = false
            inFlightRef.current = false
            return
        }

        if (hasCheckedRef.current || inFlightRef.current) return
        hasCheckedRef.current = true
        inFlightRef.current = true

        let cancelled = false

        ;(async () => {
            try {
                const getCurrentUser = await loadCurrentUser()
                if (cancelled) return
                await getCurrentUser()
                if (cancelled) return
                await logout()
            } catch (error) {
                const message = String(
                    error && typeof error === 'object' && 'message' in error
                        ? error.message
                        : error ?? ''
                ).toLowerCase()

                if (message.includes('access token has been revoked')) {
                    if (cancelled) return
                    await logout()
                }
            } finally {
                inFlightRef.current = false
            }
        })()

        return () => {
            cancelled = true
        }
    }, [enabled, loading, user, logout, loadCurrentUser])
}
