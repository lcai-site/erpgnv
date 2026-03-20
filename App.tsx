import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { DateFilterProvider } from './context/DateFilterContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './lib/contexts/AuthContext';
import { NotificationProvider } from './lib/contexts/NotificationContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Loader2 } from 'lucide-react';

// Lazy loaded pages for better code splitting
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const Logistics = lazy(() => import('./pages/Logistics').then(m => ({ default: m.Logistics })));
const Customers = lazy(() => import('./pages/Customers').then(m => ({ default: m.Customers })));
const Sales = lazy(() => import('./pages/Sales').then(m => ({ default: m.Sales })));
const Subscriptions = lazy(() => import('./pages/Subscriptions').then(m => ({ default: m.Subscriptions })));
const Recovery = lazy(() => import('./pages/Recovery').then(m => ({ default: m.Recovery })));
const SettingsPage = lazy(() => import('./pages/Settings').then(m => ({ default: m.SettingsPage })));
const SolicitacoesPage = lazy(() => import('./pages/Solicitacoes').then(m => ({ default: m.SolicitacoesPage })));
const NovaSolicitacaoPage = lazy(() => import('./pages/Solicitacoes/NovaSolicitacao').then(m => ({ default: m.NovaSolicitacaoPage })));
const DetalhesSolicitacaoPage = lazy(() => import('./pages/Solicitacoes/DetalhesSolicitacao').then(m => ({ default: m.DetalhesSolicitacaoPage })));
const TestSupabasePage = lazy(() => import('./pages/TestSupabase').then(m => ({ default: m.TestSupabasePage })));
const EstoquePage = lazy(() => import('./pages/Estoque').then(m => ({ default: m.EstoquePage })));
const DesempenhoVendedoras = lazy(() => import('./pages/DesempenhoVendedoras').then(m => ({ default: m.DesempenhoVendedoras })));
const CRMLeads = lazy(() => import('./pages/CRM/Leads').then(m => ({ default: m.CRMLeads })));
const CRMConfig = lazy(() => import('./pages/CRM/Config').then(m => ({ default: m.CRMConfig })));
const CRMPipelines = lazy(() => import('./pages/CRM/Pipelines').then(m => ({ default: m.CRMPipelines })));
const CRMEtapas = lazy(() => import('./pages/CRM/Etapas').then(m => ({ default: m.CRMEtapas })));
const CRMTags = lazy(() => import('./pages/CRM/Tags').then(m => ({ default: m.CRMTags })));
const CRMAutomacoes = lazy(() => import('./pages/CRM/Automacoes').then(m => ({ default: m.CRMAutomacoes })));
const UsuariosPage = lazy(() => import('./pages/Usuarios').then(m => ({ default: m.UsuariosPage })));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      <span className="text-slate-500 text-sm">Carregando...</span>
    </div>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { session, loading } = useAuth();
  const [showLoading, setShowLoading] = React.useState(true);

  // Timeout de segurança: não ficar em loading por mais de 3 segundos
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Mostrar loading apenas se estiver carregando E ainda não passou o timeout
  if (loading && showLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <span className="text-slate-500 text-sm">Carregando sistema...</span>
        </div>
      </div>
    );
  }

  // Se não tem sessão após o loading (ou timeout), redireciona para login
  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const SuspensePage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  </ErrorBoundary>
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <DateFilterProvider>
            <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <Routes>
                {/* Rota Pública */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/test-supabase" element={
                  <SuspensePage><TestSupabasePage /></SuspensePage>
                } />

                {/* Rotas Privadas */}
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Layout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<SuspensePage><Dashboard /></SuspensePage>} />
                  <Route path="logistics" element={<SuspensePage><Logistics /></SuspensePage>} />
                  <Route path="estoque" element={<SuspensePage><EstoquePage /></SuspensePage>} />
                  <Route path="sales" element={<SuspensePage><Sales /></SuspensePage>} />
                  <Route path="customers" element={<SuspensePage><Customers /></SuspensePage>} />
                  <Route path="subscriptions" element={<SuspensePage><Subscriptions /></SuspensePage>} />
                  <Route path="recovery" element={<SuspensePage><Recovery /></SuspensePage>} />
                  <Route path="pos-venda" element={<SuspensePage><DesempenhoVendedoras /></SuspensePage>} />
                  <Route path="crm/leads" element={<SuspensePage><CRMLeads /></SuspensePage>} />
                  <Route path="crm/config" element={<SuspensePage><CRMConfig /></SuspensePage>} />
                  <Route path="crm/pipelines" element={<SuspensePage><CRMPipelines /></SuspensePage>} />
                  <Route path="crm/etapas" element={<SuspensePage><CRMEtapas /></SuspensePage>} />
                  <Route path="crm/tags" element={<SuspensePage><CRMTags /></SuspensePage>} />
                  <Route path="crm/automacoes" element={<SuspensePage><CRMAutomacoes /></SuspensePage>} />
                  <Route path="usuarios" element={<SuspensePage><UsuariosPage /></SuspensePage>} />
                  
                  <Route path="solicitacoes" element={<SuspensePage><SolicitacoesPage /></SuspensePage>} />
                  <Route path="solicitacoes/nova" element={<SuspensePage><NovaSolicitacaoPage /></SuspensePage>} />
                  <Route path="solicitacoes/:id" element={<SuspensePage><DetalhesSolicitacaoPage /></SuspensePage>} />
                  <Route path="settings" element={<SuspensePage><SettingsPage /></SuspensePage>} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </HashRouter>
          </DateFilterProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;