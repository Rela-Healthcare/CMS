import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Inbox, CalendarToday, Assessment, HelpCircle, LogOut, Stethoscope } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/lead-box', icon: Inbox, label: 'Lead Box' },
    { to: '/reports', icon: Assessment, label: 'Reports' },
    { to: '/appointments', icon: CalendarToday, label: 'Appointments' },
  ];

  return (
    <aside className="h-screen sticky left-0 w-64 flex-shrink-0 bg-surface-container-low border-r border-outline-variant flex flex-col py-6 px-4">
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
  );
};

export default Sidebar;