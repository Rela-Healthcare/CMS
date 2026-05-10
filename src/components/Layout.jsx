import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Inbox, Calendar, BarChart3, HelpCircle, LogOut, Stethoscope } from 'lucide-react';
import Header from './Header';
import PatientIntakeForm from './PatientIntakeForm';
import { currentUser } from '../data/mockData';

const Layout = ({ children, title = 'MedCloud CMS' }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/lead-box', icon: Inbox, label: 'Lead Box' },
    { to: '/reports', icon: BarChart3, label: 'Reports' },
    { to: '/appointments', icon: Calendar, label: 'Appointments' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Sidebar */}
      <aside className="fixed top-0 left-0 h-screen w-64 bg-surface-container-low border-r border-outline-variant flex flex-col py-6 px-4 z-30">
        <div className="mb-6 flex items-center gap-3 px-3">
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-h3 text-[20px] font-bold text-primary leading-tight">MedCloud Health</h1>
            <p className="font-body-md text-on-surface-variant">Clinical Admin</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'text-secondary font-bold border-r-4 border-secondary bg-surface-container'
                    : 'text-on-surface-variant hover:text-secondary hover:bg-surface-container-high'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-body-md">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-outline-variant pt-4 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-secondary transition-all" href="#">
            <HelpCircle className="w-5 h-5" />
            <span className="font-body-md">Help Support</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-error transition-all" href="#">
            <LogOut className="w-5 h-5" />
            <span className="font-body-md">Logout</span>
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="ml-64 flex flex-col min-h-screen">
        {/* Fixed Header */}
        <header className="sticky top-0 z-20 bg-surface border-b border-outline-variant shadow-sm">
          <Header title={title} onNewPatientClick={() => setIsFormOpen(true)} />
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto pb-4">
          {children}
        </main>

        {/* Fixed Footer */}
        <footer className="sticky bottom-0 bg-surface-container-lowest border-t border-outline-variant flex justify-between items-center px-10 py-4 z-10">
          <div className="flex flex-col">
            <span className="font-label-caps text-on-surface-variant">MedCloud Systems</span>
            <p className="font-caption text-on-surface-variant opacity-70">© 2024 MedCloud Systems • Clinical Performance Portal</p>
          </div>
          <div className="flex items-center gap-6">
            <a className="font-caption text-on-surface-variant hover:underline flex items-center gap-1" href="#">
              <span className="w-2 h-2 rounded-full bg-on-tertiary-container"></span>
              System Status: Optimal
            </a>
            <a className="font-caption text-on-surface-variant hover:underline" href="#">Privacy Policy</a>
            <a className="font-caption text-on-surface-variant hover:underline" href="#">Technical Support</a>
          </div>
        </footer>
      </div>

      <PatientIntakeForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
};

export default Layout;