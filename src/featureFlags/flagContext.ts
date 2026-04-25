import { createContext } from 'react'
import type { DeploymentEnv, FeatureFlagKey } from './flagCatalog'

export type FeatureFlagTargetingMode = 'auto' | 'person_only' | 'person_and_group'

export interface FeatureFlagContextValue {
    deploymentEnv: DeploymentEnv
    posthogEnabled: boolean
    posthogReady: boolean
    posthogValues: Partial<Record<FeatureFlagKey, boolean>>
    targetingMode: FeatureFlagTargetingMode
    refreshVersion: number
}

export const FeatureFlagContext = createContext<FeatureFlagContextValue>({
    deploymentEnv: 'dev',
    posthogEnabled: false,
    posthogReady: true,
    posthogValues: {},
    targetingMode: 'auto',
    refreshVersion: 0,
})
