import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Briefcase, LogOut } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Candidates', path: '/candidates', icon: <Users size={20} /> },
    { name: 'Add Candidate', path: '/add-candidate', icon: <UserPlus size={20} /> },
    { name: 'Job Requirements', path: '/job-requirements', icon: <Briefcase size={20} /> },
  ];

  return (
    <div className="w-64 bg-white border-r h-screen fixed top-0 left-0 flex flex-col shadow-sm">
      <div className="p-6 border-b flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
          S
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">SmartHire AI</h1>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive(item.path)
                ? 'bg-blue-50 text-blue-700 font-semibold'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>
      
      <div className="p-4 border-t">
        <button className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg w-full transition-colors">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

const Topnav = () => {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8 sticky top-0 z-10">
      <h2 className="text-lg font-medium text-gray-700">Candidate Shortlisting System</h2>
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
          HR
        </div>
      </div>
    </header>
  );
};

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <Topnav />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
