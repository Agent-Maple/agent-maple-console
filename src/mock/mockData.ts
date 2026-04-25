/**
 * Mock data for local development with VITE_MOCK_MODE=true
 */
import type { User, Organization, Project, Contact } from '../api/types';

export const MOCK_USER: User = {
    id: 'mock-user-001',
    email: 'dev@agentmaple.ca',
    name: 'Dev User',
    role: 'owner',
    organizationId: 'mock-org-001',
    tenantId: 'mock-org-001',
    mfaEnabled: false,
    createdAt: '2025-01-01T00:00:00Z',
};

export const MOCK_ORGS: Organization[] = [
    {
        id: 'mock-org-001',
        name: 'Acme Corp',
        projectCount: 2,
        memberCount: 3,
        plan: 'professional',
        createdAt: '2025-01-01T00:00:00Z',
    },
    {
        id: 'mock-org-002',
        name: 'Maple Demo',
        projectCount: 1,
        memberCount: 1,
        plan: 'starter',
        createdAt: '2025-03-15T00:00:00Z',
    },
];

export const MOCK_PROJECTS: Project[] = [
    {
        id: 'mock-proj-001',
        organizationId: 'mock-org-001',
        name: 'Customer Support',
        agentStatus: 'online',
        threadCount: 24,
        issueCount: 5,
        lastActivityAt: '2026-04-09T14:22:00Z',
        createdAt: '2025-01-10T00:00:00Z',
    },
    {
        id: 'mock-proj-002',
        organizationId: 'mock-org-001',
        name: 'Sales Intake',
        agentStatus: 'offline',
        threadCount: 7,
        issueCount: 2,
        lastActivityAt: '2026-04-08T09:00:00Z',
        createdAt: '2025-02-20T00:00:00Z',
    },
    {
        id: 'mock-proj-003',
        organizationId: 'mock-org-002',
        name: 'Demo Agent',
        agentStatus: 'online',
        threadCount: 3,
        issueCount: 0,
        lastActivityAt: '2026-04-07T11:30:00Z',
        createdAt: '2025-03-20T00:00:00Z',
    },
];

export const MOCK_CONTACTS: Contact[] = [
    {
        id: 'mock-contact-001',
        projectId: 'mock-proj-001',
        name: 'Alice Nguyen',
        phone: '+16045550100',
        email: 'alice@example.com',
        company: 'Acme Inc',
        createdAt: '2025-02-01T00:00:00Z',
    },
    {
        id: 'mock-contact-002',
        projectId: 'mock-proj-001',
        name: 'Bob Smith',
        phone: '+14165550188',
        email: 'bob@example.com',
        createdAt: '2025-03-05T00:00:00Z',
    },
    {
        id: 'mock-contact-003',
        projectId: 'mock-proj-001',
        name: 'Carol White',
        phone: '+17785550244',
        email: 'carol@example.com',
        company: 'White Consulting',
        createdAt: '2025-04-10T00:00:00Z',
    },
];

export const MOCK_TEAM_MEMBERS = [
    {
        id: 'mock-user-001',
        email: 'dev@agentmaple.ca',
        name: 'Dev User',
        role: 'owner',
        status: 'active',
        created_at: '2025-01-01T00:00:00Z',
    },
    {
        id: 'mock-user-002',
        email: 'alice@agentmaple.ca',
        name: 'Alice Admin',
        role: 'admin',
        status: 'active',
        created_at: '2025-02-01T00:00:00Z',
    },
    {
        id: 'mock-user-003',
        email: 'bob@agentmaple.ca',
        name: 'Bob Member',
        role: 'member',
        status: 'active',
        created_at: '2025-03-01T00:00:00Z',
    },
];

export const MOCK_KNOWLEDGE_SOURCES = [
    {
        id: 'mock-ds-001',
        project_id: 'mock-proj-001',
        name: 'Product FAQ.pdf',
        type: 'pdf',
        status: 'ready',
        chunk_count: 42,
        created_at: '2025-02-15T00:00:00Z',
        updated_at: '2025-02-15T00:00:00Z',
    },
    {
        id: 'mock-ds-002',
        project_id: 'mock-proj-001',
        name: 'Onboarding Guide.docx',
        type: 'doc',
        status: 'ready',
        chunk_count: 18,
        created_at: '2025-03-20T00:00:00Z',
        updated_at: '2025-03-20T00:00:00Z',
    },
];
