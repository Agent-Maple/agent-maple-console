import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Sidebar from '../Sidebar'

vi.mock('../../hooks/useApiQuery', () => ({
    useApiQuery: () => ({
        data: {
            firstName: 'Site',
            phoneNumber: '+1 555-000-0000',
        },
        isLoading: false,
    }),
}))

describe('Sidebar navigation', () => {
    const renderProjectSidebar = () => {
        render(
            <MemoryRouter initialEntries={['/org_1/proj_1/contacts']}>
                <Routes>
                    <Route path="/:orgId/:projId/contacts" element={<Sidebar />} />
                </Routes>
            </MemoryRouter>
        )
    }

    const renderOrgSidebar = () => {
        render(
            <MemoryRouter initialEntries={['/org_1/projects']}>
                <Routes>
                    <Route path="/:orgId/projects" element={<Sidebar />} />
                </Routes>
            </MemoryRouter>
        )
    }

    it('shows Personality nav item', () => {
        renderProjectSidebar()

        expect(screen.getByRole('link', { name: 'Personality' })).toBeInTheDocument()
    })

    it('shows Organization Billing with beta badge', () => {
        renderOrgSidebar()

        expect(screen.getByRole('link', { name: 'Billing' })).toBeInTheDocument()
        expect(screen.getAllByText('β')).toHaveLength(3)
    })
})
