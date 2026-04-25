/**
 * MSW request handlers for mock mode (VITE_MOCK_MODE=true)
 */
import { http, HttpResponse } from 'msw';
import {
    MOCK_CONTACTS,
    MOCK_KNOWLEDGE_SOURCES,
    MOCK_ORGS,
    MOCK_PROJECTS,
    MOCK_TEAM_MEMBERS,
} from './mockData';

const API_BASE = 'https://api.dev.agentmaple.ca';

const wrap = <T>(data: T) => ({ success: true, code: 200, data });

// ── Tenants / Orgs ──────────────────────────────────────────────────────────

const mockApiTenants = MOCK_ORGS.map((org) => ({
    id: org.id,
    name: org.name,
    projects_count: org.projectCount,
    created_at: org.createdAt,
}));

// ── Projects ────────────────────────────────────────────────────────────────

const toApiProject = (p: (typeof MOCK_PROJECTS)[number]) => ({
    id: p.id,
    tenant_id: p.organizationId,
    organization_id: p.organizationId,
    name: p.name,
    agent_status: p.agentStatus,
    thread_count: p.threadCount,
    issue_count: p.issueCount,
    last_activity_at: p.lastActivityAt,
    created_at: p.createdAt,
});

// ── Contacts ────────────────────────────────────────────────────────────────

const toApiContact = (c: (typeof MOCK_CONTACTS)[number]) => ({
    id: c.id,
    project_id: c.projectId,
    name: c.name,
    phone: c.phone,
    email: c.email,
    company: c.company ?? null,
    created_at: c.createdAt,
});

export const handlers = [
    // User tenants (org list for non-admin)
    http.get(`${API_BASE}/user/tenants`, () =>
        HttpResponse.json(wrap(mockApiTenants))
    ),

    // Admin tenants
    http.get(`${API_BASE}/admin/tenants`, () =>
        HttpResponse.json(wrap(mockApiTenants))
    ),

    // Single admin tenant
    http.get(`${API_BASE}/admin/tenants/:id`, ({ params }) => {
        const tenant = mockApiTenants.find((t) => String(t.id) === params.id);
        if (!tenant) return new HttpResponse(null, { status: 404 });
        return HttpResponse.json(wrap(tenant));
    }),

    // Create tenant
    http.post(`${API_BASE}/user/tenants`, async ({ request }) => {
        const body = (await request.json()) as { name: string };
        const newTenant = {
            id: `mock-org-${Date.now()}`,
            name: body.name,
            projects_count: 0,
            created_at: new Date().toISOString(),
        };
        return HttpResponse.json(wrap(newTenant), { status: 201 });
    }),

    // Projects list (current tenant via header)
    http.get(`${API_BASE}/projects/`, ({ request }) => {
        const tenantId = request.headers.get('x-tenant-id');
        const projects = MOCK_PROJECTS
            .filter((p) => !tenantId || p.organizationId === tenantId)
            .map(toApiProject);
        return HttpResponse.json(wrap(projects));
    }),

    // Single project
    http.get(`${API_BASE}/projects/:id`, ({ params }) => {
        const project = MOCK_PROJECTS.find((p) => p.id === params.id);
        if (!project) return new HttpResponse(null, { status: 404 });
        return HttpResponse.json(wrap(toApiProject(project)));
    }),

    // Create project
    http.post(`${API_BASE}/projects/`, async ({ request }) => {
        const body = (await request.json()) as { name: string };
        const tenantId = request.headers.get('x-tenant-id') ?? 'mock-org-001';
        const newProject = toApiProject({
            id: `mock-proj-${Date.now()}`,
            organizationId: tenantId,
            name: body.name,
            agentStatus: 'offline',
            threadCount: 0,
            issueCount: 0,
            lastActivityAt: new Date().toISOString(),
            createdAt: new Date().toISOString(),
        });
        return HttpResponse.json(wrap(newProject), { status: 201 });
    }),

    // Contacts (people service uses /tenants/users for team, separate for contacts)
    // The contacts endpoint path is project-scoped
    http.get(`${API_BASE}/contacts`, ({ request }) => {
        const url = new URL(request.url);
        const projectId = url.searchParams.get('project_id');
        const contacts = MOCK_CONTACTS
            .filter((c) => !projectId || c.projectId === projectId)
            .map(toApiContact);
        return HttpResponse.json(wrap(contacts));
    }),

    // Team members
    http.get(`${API_BASE}/tenants/users`, () =>
        HttpResponse.json(wrap(MOCK_TEAM_MEMBERS))
    ),

    // Invite user (no-op)
    http.post(`${API_BASE}/tenants/send-invitation`, () =>
        HttpResponse.json(wrap({ message: 'Invitation sent' }))
    ),

    // Knowledge sources
    http.get(`${API_BASE}/datasources`, ({ request }) => {
        const url = new URL(request.url);
        const projectId = url.searchParams.get('project_id');
        const sources = MOCK_KNOWLEDGE_SOURCES
            .filter((s) => !projectId || s.project_id === projectId);
        return HttpResponse.json(wrap(sources));
    }),

    // Upload knowledge source (no-op)
    http.post(`${API_BASE}/datasources/upload`, () =>
        HttpResponse.json(wrap({ id: `mock-ds-${Date.now()}`, status: 'pending' }), { status: 201 })
    ),

    // Disable/enable tenant (project status)
    http.post(`${API_BASE}/admin/tenants/:id/disable`, () =>
        HttpResponse.json(wrap({ message: 'OK' }))
    ),

    // OAuth tokens / cloud knowledge (empty)
    http.get(`${API_BASE}/oauth2/tokens`, () =>
        HttpResponse.json(wrap([]))
    ),

    // Google Drive config
    http.get(`${API_BASE}/datasources/google-drive-config`, () =>
        HttpResponse.json(wrap([]))
    ),

    // SharePoint config
    http.get(`${API_BASE}/datasources/sharepoint-config`, () =>
        HttpResponse.json(wrap([]))
    ),

    // Agent / personality config (catch-all for personality/voice pages)
    http.get(`${API_BASE}/chat/conversation_parameter_templates/:id`, () =>
        HttpResponse.json(wrap(null), { status: 404 })
    ),

    // Issues
    http.get(`${API_BASE}/projects/:projectId/issues`, () =>
        HttpResponse.json(wrap([]))
    ),
];
