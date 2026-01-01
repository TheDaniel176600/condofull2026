
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, DollarSign, CalendarCheck, Sparkles,
  Menu, X, LogOut, Wind, Building2, UserCog, CheckSquare, 
  AlertOctagon, Home, Briefcase, FileText, Smartphone, Download,
  CloudDownload, History, Bell
} from 'lucide-react';
import { ModuleType, Resident, UserRole, Task, Occurrence, Reservation, SaunaSession, FinancialTransaction, PerformedService, Reminder } from './types';
import ClientDashboard from './views/ClientDashboard';
import ResidentsView from './views/ResidentsView';
import FinancialView from './views/FinancialView';
import SaunaView from './views/SaunaView';
import ReservationsView from './views/ReservationsView';
import CleaningView from './views/CleaningView';
import LoginView from './views/LoginView';
import AccessManagementView from './views/AccessManagementView';
import AccessHistoryView from './views/AccessHistoryView';
import RemindersView from './views/RemindersView';
import TasksView from './views/TasksView';
import OccurrencesView from './views/OccurrencesView';
import ServicesView from './views/ServicesView';
import ReportsView from './views/ReportsView';
import { db, collection, query, where, onSnapshot, doc, updateDoc } from './services/firebaseConfig';

export const DynamicLogo: React.FC<{ logo?: string, className?: string }> = ({ logo, className = "w-8 h-8" }) => (
  <div className={`${className} overflow-hidden rounded-lg border border-slate-700 bg-slate-800 flex items-center justify-center shrink-0`}>
    {logo ? (
      <img src={logo} alt="Logo" className="w-full h-full object-cover" />
    ) : (
      <Building2 className="text-slate-500 w-1/2 h-1/2" />
    )}
  </div>
);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [view, setView] = useState<'LOGIN' | 'APP'>('LOGIN');
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.DASHBOARD);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [branding, setBranding] = useState({ nome: 'Edifício Amaranthus', logo: '' });
  
  // PWA Install State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBtn, setShowInstallBtn] = useState(false);

  const [residents, setResidents] = useState<Resident[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [occurrences, setOccurrences] = useState<Occurrence[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [saunaSessions, setSaunaSessions] = useState<SaunaSession[]>([]);
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([]);
  const [performedServices, setPerformedServices] = useState<PerformedService[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);

  const CONDOMINIO_ID = "VeMhb3zf9qLPQpVLeXp4";

  useEffect(() => {
    // Escuta o evento de instalação do PWA
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBtn(true);
      console.log('PWA Pronto para ser instalado.');
    });

    window.addEventListener('appinstalled', () => {
      setShowInstallBtn(false);
      setDeferredPrompt(null);
      console.log('PWA Instalado com sucesso.');
    });
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    setDeferredPrompt(null);
    setShowInstallBtn(false);
  };

  useEffect(() => {
    const unsubBranding = onSnapshot(doc(db, 'configuracoes', 'branding'), (docSnap) => {
      if (docSnap.exists()) {
        setBranding(docSnap.data() as any);
      }
    });
    return () => unsubBranding();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('amaranthus_session');
    if (saved) {
      const userData = JSON.parse(saved);
      setCurrentUser(userData);
      setView('APP');

      const unsubUser = onSnapshot(doc(db, 'usuarios', userData.id), (docSnap) => {
        if (docSnap.exists()) {
          const remoteData = docSnap.data();
          if (remoteData.forceLogout === true) {
            handleLogout();
            alert("Sua sessão foi encerrada remotamente por um administrador.");
          }
        }
      });
      return () => unsubUser();
    }
  }, [view]);

  useEffect(() => {
    if (view === 'APP') {
      const qRes = query(collection(db, 'moradores'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubRes = onSnapshot(qRes, (snapshot) => {
        const data: Resident[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as Resident));
        setResidents(data);
      });
      const qTasks = query(collection(db, 'tarefas'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubTasks = onSnapshot(qTasks, (snapshot) => {
        const data: Task[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as Task));
        setTasks(data);
      });
      const qOcc = query(collection(db, 'ocorrencias'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubOcc = onSnapshot(qOcc, (snapshot) => {
        const data: Occurrence[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as Occurrence));
        setOccurrences(data);
      });
      const qReservations = query(collection(db, 'agendamentos'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubResv = onSnapshot(qReservations, (snapshot) => {
        const data: Reservation[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as Reservation));
        setReservations(data);
      });
      const qSauna = query(collection(db, 'sauna_uso'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubSauna = onSnapshot(qSauna, (snapshot) => {
        const data: SaunaSession[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as SaunaSession));
        setSaunaSessions(data);
      });
      const qFin = query(collection(db, 'contas'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubFin = onSnapshot(qFin, (snapshot) => {
        const data: FinancialTransaction[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as FinancialTransaction));
        setTransactions(data);
      });
      const qServ = query(collection(db, 'servicos_realizados'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubServ = onSnapshot(qServ, (snapshot) => {
        const data: PerformedService[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as PerformedService));
        setPerformedServices(data);
      });
      const qReminders = query(collection(db, 'lembretes'), where('condominioId', '==', CONDOMINIO_ID));
      const unsubRem = onSnapshot(qReminders, (snapshot) => {
        const data: Reminder[] = [];
        snapshot.forEach((docSnap) => data.push({ id: docSnap.id, ...docSnap.data() } as Reminder));
        setReminders(data);
      });
      return () => { unsubRes(); unsubTasks(); unsubOcc(); unsubResv(); unsubSauna(); unsubFin(); unsubServ(); unsubRem(); };
    }
  }, [view]);

  const handleLoginSuccess = (userData: any) => {
    setCurrentUser(userData);
    localStorage.setItem('amaranthus_session', JSON.stringify(userData));
    setView('APP');
  };

  const handleLogout = async () => {
    if (currentUser) {
      if (currentUser.historySessionId) {
        try {
          const logoutTime = new Date();
          const loginTime = new Date(currentUser.ultimoAcesso);
          const diffMs = logoutTime.getTime() - loginTime.getTime();
          const hours = Math.floor(diffMs / 3600000);
          const minutes = Math.floor((diffMs % 3600000) / 60000);
          const duracaoStr = `${hours}h ${minutes}min`;
          await updateDoc(doc(db, 'historico_acessos', currentUser.historySessionId), {
            logoutEm: logoutTime.toISOString(),
            duracao: duracaoStr,
            status: 'concluido'
          });
        } catch (e) { console.error(e); }
      }
      try {
        await updateDoc(doc(db, 'usuarios', currentUser.id), { sessaoAtiva: false });
      } catch (e) { console.error(e); }
    }
    localStorage.removeItem('amaranthus_session');
    setCurrentUser(null);
    setView('LOGIN');
    setActiveModule(ModuleType.DASHBOARD);
  };

  if (view === 'LOGIN') return <LoginView onLoginSuccess={handleLoginSuccess} />;

  const userRole = (currentUser?.tipo || 'MORADOR') as UserRole;
  const isOwner = userRole === UserRole.OWNER;
  
  const modules = [
    { type: ModuleType.DASHBOARD, icon: LayoutDashboard, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR, UserRole.MORADOR], color: 'text-blue-400' },
    { type: ModuleType.ACCESS_MANAGEMENT, icon: UserCog, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO], color: 'text-purple-400' },
    { type: ModuleType.ACCESS_HISTORY, icon: History, roles: [UserRole.OWNER, UserRole.SINDICO], color: 'text-slate-400' },
    { type: ModuleType.REMINDERS, icon: Bell, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR], color: 'text-blue-500' },
    { type: ModuleType.RESIDENTS, icon: Users, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR], color: 'text-emerald-400' },
    { type: ModuleType.SERVICES, icon: Briefcase, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR], color: 'text-amber-500' },
    { type: ModuleType.TASKS, icon: CheckSquare, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR], color: 'text-amber-400' },
    { type: ModuleType.REPORTS, icon: FileText, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO], color: 'text-indigo-400' },
    { type: ModuleType.OCCURRENCES, icon: AlertOctagon, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR, UserRole.MORADOR], color: 'text-red-400' },
    { type: ModuleType.RESERVATIONS, icon: CalendarCheck, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR, UserRole.MORADOR], color: 'text-sky-400' },
    { type: ModuleType.CLEANING, icon: Sparkles, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR], color: 'text-cyan-400' },
    { type: ModuleType.SAUNA, icon: Wind, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO, UserRole.ZELADOR, UserRole.MORADOR], color: 'text-rose-400' },
    { type: ModuleType.FINANCIAL, icon: DollarSign, roles: [UserRole.OWNER, UserRole.SINDICO, UserRole.SUBSINDICO], color: 'text-green-400' }
  ];

  const visibleModules = isOwner ? modules : modules.filter(m => m.roles.includes(userRole));

  const renderContent = () => {
    switch (activeModule) {
      case ModuleType.DASHBOARD: return <ClientDashboard tasks={tasks} occurrences={occurrences} reservations={reservations} saunaSessions={saunaSessions} transactions={transactions} residentsCount={residents.length} reminders={reminders} onNavigate={setActiveModule} activeModules={visibleModules.map(m => m.type)} />;
      case ModuleType.ACCESS_MANAGEMENT: return <AccessManagementView />;
      case ModuleType.ACCESS_HISTORY: return <AccessHistoryView />;
      case ModuleType.REMINDERS: return <RemindersView />;
      case ModuleType.RESIDENTS: return <ResidentsView currentCondominioId={CONDOMINIO_ID} userRole={userRole} />;
      case ModuleType.SERVICES: return <ServicesView currentCondominioId={CONDOMINIO_ID} performedServices={performedServices} />;
      case ModuleType.TASKS: return <TasksView />;
      case ModuleType.REPORTS: return <ReportsView reservations={reservations} currentCondominioId={CONDOMINIO_ID} branding={branding} />;
      case ModuleType.OCCURRENCES: return <OccurrencesView currentCondominioId={CONDOMINIO_ID} userRole={userRole} />;
      case ModuleType.SAUNA: return <SaunaView residents={residents} currentCondominioId={CONDOMINIO_ID} />;
      case ModuleType.RESERVATIONS: return <ReservationsView residents={residents} currentCondominioId={CONDOMINIO_ID} onBack={() => setActiveModule(ModuleType.DASHBOARD)} />;
      case ModuleType.CLEANING: return <CleaningView currentCondominioId={CONDOMINIO_ID} />;
      case ModuleType.FINANCIAL: return <FinancialView currentCondominioId={CONDOMINIO_ID} transactions={transactions} />;
      default: return <div className="p-20 text-center opacity-20"><Building2 size={80} className="mx-auto" /></div>;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 overflow-hidden font-sans">
      <aside className={`hidden lg:flex ${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 transition-all duration-300 flex-col z-50 shadow-xl relative print:hidden`}>
        <div className={`p-4 flex items-center gap-3 transition-all duration-300 ${!isSidebarOpen ? 'justify-center' : ''}`}>
          <DynamicLogo logo={branding.logo} className={`shrink-0 transition-all duration-300 ${isSidebarOpen ? 'w-10 h-10' : 'w-8 h-8'}`} />
          {isSidebarOpen && (
            <div className="animate-in fade-in duration-500 truncate">
               <span className="text-white font-bold text-base tracking-tight block leading-none truncate">{branding.nome}</span>
               <span className="text-[9px] font-medium text-slate-400 uppercase tracking-widest mt-1">Gestão v2.0</span>
            </div>
          )}
        </div>
        
        <nav className={`flex-1 mt-4 px-3 space-y-1 overflow-y-auto custom-scrollbar transition-all`}>
          {visibleModules.map((mod) => (
            <button 
              key={mod.type} 
              onClick={() => setActiveModule(mod.type)} 
              className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-all ${activeModule === mod.type ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:bg-white/5 hover:text-white'} ${!isSidebarOpen ? 'justify-center' : ''}`}
            >
              <mod.icon size={18} className="shrink-0" />
              {isSidebarOpen && <span className="font-medium text-sm truncate">{mod.type}</span>}
            </button>
          ))}

          {showInstallBtn && isSidebarOpen && (
            <button 
              onClick={handleInstallClick}
              className="w-full mt-6 bg-emerald-600 text-white p-3 rounded-xl flex items-center gap-3 shadow-lg hover:bg-emerald-500 transition-all animate-pulse"
            >
              <CloudDownload size={20} />
              <div className="text-left">
                <p className="text-[10px] font-black uppercase leading-none">Instalar App</p>
                <p className="text-[8px] opacity-70">Acesso Rápido</p>
              </div>
            </button>
          )}
        </nav>

        <div className={`p-4 border-t border-white/5`}>
          <button onClick={handleLogout} className={`w-full flex items-center gap-3 p-2 text-red-400 hover:text-red-300 rounded-lg transition-all ${!isSidebarOpen ? 'justify-center' : ''}`}>
            <LogOut size={18} />
            {isSidebarOpen && <span className="font-medium text-sm">Sair</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative print:overflow-visible">
        <header className="h-14 bg-white border-b flex items-center justify-between px-4 lg:px-6 shrink-0 z-40 print:hidden">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="hidden lg:flex p-1.5 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors">
               <Menu size={20} />
            </button>
            <div className="flex flex-col">
              <h1 className="text-sm font-bold text-slate-800 uppercase tracking-tight truncate max-w-[200px] leading-none">{activeModule}</h1>
              {isOwner && <span className="text-[8px] font-bold text-amber-500 uppercase tracking-widest mt-0.5">Administrador Master</span>}
            </div>
          </div>
          <div className="flex items-center gap-3">
             {showInstallBtn && (
               <button onClick={handleInstallClick} className="lg:hidden p-2 bg-emerald-100 text-emerald-700 rounded-lg border border-emerald-200 flex items-center gap-2">
                 <Download size={18} />
                 <span className="text-[10px] font-black">BAIXAR APP</span>
               </button>
             )}
             <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800 leading-none">{currentUser?.nome}</p>
                <p className="text-[9px] text-slate-400 uppercase font-medium mt-0.5">{userRole}</p>
             </div>
             <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
                {currentUser?.foto ? <img src={currentUser.foto} className="w-full h-full object-cover" /> : <UserCog size={16} className="text-slate-400" />}
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-6 bg-slate-50 custom-scrollbar pb-24 lg:pb-6 print:p-0 print:bg-white print:overflow-visible">
          <div className="max-w-[1400px] mx-auto">{renderContent()}</div>
        </div>

        <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-14 bg-white border-t flex items-center justify-around px-2 z-[500] shadow-xl pb-safe print:hidden">
          {[
            { type: ModuleType.DASHBOARD, icon: Home, label: 'Início' },
            { type: ModuleType.SERVICES, icon: Briefcase, label: 'Serviços' },
            { type: ModuleType.RESERVATIONS, icon: CalendarCheck, label: 'Agenda' },
            { type: ModuleType.OCCURRENCES, icon: AlertOctagon, label: 'Avisos' },
          ].map((item) => (
            <button key={item.type} onClick={() => setActiveModule(item.type)} className={`flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-lg transition-all ${activeModule === item.type ? 'text-blue-600' : 'text-slate-400'}`}>
              <item.icon size={20} />
              <span className="text-[8px] font-bold uppercase">{item.label}</span>
            </button>
          ))}
          <button onClick={() => setIsMobileMenuOpen(true)} className="flex flex-col items-center justify-center gap-1 text-slate-400 px-3 py-1"><Menu size={20} /><span className="text-[8px] font-bold uppercase">Menu</span></button>
        </nav>

        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 bg-slate-900/95 backdrop-blur-md z-[999] p-4 flex flex-col animate-in fade-in duration-200">
            <div className="flex justify-between items-center mb-6">
               <div className="flex items-center gap-3 text-white">
                  <DynamicLogo logo={branding.logo} className="w-8 h-8" />
                  <span className="font-bold text-sm tracking-tight">{branding.nome}</span>
               </div>
               <button onClick={() => setIsMobileMenuOpen(false)} className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white"><X size={24} /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 flex-1 overflow-y-auto pb-10">
              {visibleModules.map((mod) => (
                <button key={mod.type} onClick={() => { setActiveModule(mod.type); setIsMobileMenuOpen(false); }} className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${activeModule === mod.type ? 'bg-blue-600 border-blue-400 text-white' : 'bg-slate-800 border-white/5 text-slate-300'}`}>
                  <mod.icon size={24} className="mb-2" />
                  <span className="text-[10px] font-bold uppercase text-center leading-tight">{mod.type}</span>
                </button>
              ))}
              {showInstallBtn && (
                <button 
                  onClick={() => { handleInstallClick(); setIsMobileMenuOpen(false); }}
                  className="flex flex-col items-center justify-center p-4 rounded-xl border bg-emerald-600 border-emerald-400 text-white animate-pulse"
                >
                  <Download size={24} className="mb-2" />
                  <span className="text-[10px] font-bold uppercase text-center leading-tight">Instalar App</span>
                </button>
              )}
            </div>
            <div className="pt-4 border-t border-white/10"><button onClick={handleLogout} className="w-full py-4 bg-red-600 text-white rounded-xl font-bold text-xs uppercase flex items-center justify-center gap-3"><LogOut size={16} /> Sair</button></div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
