import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'

import App from './App.jsx'
import './index.css'
import { applyStoredTheme } from './utils/theme'
import AppProviders from './app/AppProviders'
import { worker } from './mock/browser'

applyStoredTheme()

async function bootstrap() {
    await worker.start({
        onUnhandledRequest: 'bypass',
        serviceWorker: {
            url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
        },
    })

    ReactDOM.createRoot(document.getElementById('root')).render(
        <StrictMode>
            <AppProviders>
                <App />
            </AppProviders>
        </StrictMode>,
    )
}

bootstrap()
