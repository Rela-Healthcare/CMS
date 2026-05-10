import {Search, Bell, Settings} from 'lucide-react';
import {currentUser} from '../data/mockData';

const Header = ({title = 'MedCloud CMS', onNewPatientClick}) => {
  return (
    <header className="flex justify-between items-center w-full px-10 py-4 gap-6 bg-surface shadow-sm sticky top-0 z-40 border-b border-outline-variant">
      <div className="flex items-center gap-8">
        <h2 className="font-h2 text-[24px] font-extrabold text-primary tracking-tight">
          {title}
        </h2>
        <div className="relative w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
          <input
            className="w-full pl-12 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg font-body-md focus:ring-2 focus:ring-secondary focus:border-secondary transition-all"
            placeholder="Search patients or records..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onNewPatientClick}
          className="bg-secondary text-white px-6 py-2 rounded-lg font-body-lg font-bold hover:opacity-90 active:scale-95 transition-all">
          New
        </button>

        <div className="flex items-center gap-2 border-l border-outline-variant pl-4">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-all">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-all">
            <Settings className="w-5 h-5" />
          </button>

          <div className="w-10 h-10 rounded-full overflow-hidden ml-2 border-2 border-secondary-fixed">
            <img
              alt="User Profile Avatar"
              className="w-full h-full object-cover"
              src={currentUser.avatar}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
