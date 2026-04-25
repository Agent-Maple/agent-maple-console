import { Navigate, Route, Routes } from 'react-router-dom'
import AuthGuard from '../components/AuthGuard'
import Layout from '../components/Layout'
import BuildTag from '../components/BuildTag'
import AcceptInvitation from '../pages/AcceptInvitation'
import ComingSoon from '../pages/ComingSoon'
import Contacts from '../pages/Contacts'
import Knowledge from '../pages/Knowledge'
import KnowledgeChunks from '../pages/KnowledgeChunks'
import Login from '../pages/Login'
import OrgSelection from '../pages/OrgSelection'
import OrgTeam from '../pages/OrgTeam'
import Personality from '../pages/Personality'
import Projects from '../pages/Projects'
import Voice from '../pages/Voice'

const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/accept-invitation" element={<AcceptInvitation />} />
                <Route path="/user/accept-invitation" element={<AcceptInvitation />} />

                <Route element={<AuthGuard><Layout /></AuthGuard>}>
                    <Route path="/" element={<OrgSelection />} />

                    <Route path="/:orgId">
                        <Route index element={<Navigate to="projects" replace />} />

                        <Route path="projects" element={<Projects />} />
                        <Route path="team" element={<OrgTeam />} />
                        <Route path="billing" element={<ComingSoon title="Billing" />} />
                        <Route path="usage" element={<ComingSoon title="Usage" />} />
                        <Route path="settings" element={<ComingSoon title="Organization Settings" />} />

                        <Route path=":projId">
                            <Route index element={<Navigate to="contacts" replace />} />
                            <Route path="threads" element={<ComingSoon title="Threads" />} />
                            <Route path="issues" element={<ComingSoon title="Issues" />} />
                            <Route path="tools-skills" element={<ComingSoon title="Skills & Tools" />} />
                            <Route path="knowledge" element={<Knowledge />} />
                            <Route path="datasources/:datasourceId/chunks" element={<KnowledgeChunks />} />
                            <Route path="contacts" element={<Contacts />} />
                            <Route path="insights" element={<ComingSoon title="Insights" />} />
                            <Route path="sms" element={<ComingSoon title="SMS" />} />
                            <Route path="voice" element={<Voice />} />
                            <Route path="personality" element={<Personality />} />
                            <Route path="email" element={<ComingSoon title="Email" />} />
                        </Route>
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <BuildTag />
        </>
    )
}

export default AppRoutes
