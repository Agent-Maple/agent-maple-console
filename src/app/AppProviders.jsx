import { QueryClientProvider } from '@tanstack/react-query'
import ErrorBoundary from '../components/ErrorBoundary'
import { AuthProvider } from '../contexts/AuthContext'
import { FeatureFlagContext } from '../featureFlags/flagContext'
import queryClient from '../queryClient'

const STATIC_FLAGS = {
    ff_beta: true,
}

const staticFlagContext = {
    deploymentEnv: 'dev',
    posthogEnabled: false,
    posthogReady: true,
    posthogValues: STATIC_FLAGS,
    targetingMode: 'person_only',
    refreshVersion: 0,
}

const AppProviders = ({ children }) => {
    return (
        <QueryClientProvider client={queryClient}>
            <ErrorBoundary>
                <AuthProvider>
                    <FeatureFlagContext.Provider value={staticFlagContext}>
                        {children}
                    </FeatureFlagContext.Provider>
                </AuthProvider>
            </ErrorBoundary>
        </QueryClientProvider>
    )
}

export default AppProviders
