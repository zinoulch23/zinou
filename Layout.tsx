import { Outlet } from 'react-router-dom';
import GlassNavigation from './GlassNavigation';
import Sidebar from './Sidebar';
import { useAuth } from '@/contexts/AuthContext';

export default function Layout() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <GlassNavigation />
      {isAuthenticated && <Sidebar />}
      <main className={`pt-16 min-h-screen ${isAuthenticated ? 'lg:ml-[260px]' : ''}`}>
        <Outlet />
      </main>
    </div>
  );
}
