import { Outlet } from 'react-router';
import { Toaster } from './ui/sonner';

export function Layout() {
  return (
    <div className="h-screen bg-white overflow-hidden">
      <Toaster position="top-center" />
      <Outlet />
    </div>
  );
}
