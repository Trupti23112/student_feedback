import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, MessageSquare, Settings, BarChart3 } from 'lucide-react';

export function Navigation() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/feedback', label: 'Feedback', icon: MessageSquare },
    ...(user?.role === 'admin' ? [
      { path: '/admin', label: 'Admin', icon: Settings },
      { path: '/analytics', label: 'Analytics', icon: BarChart3 }
    ] : [])
  ];

  return (
    <nav className="flex items-center space-x-4">
      {navItems.map(({ path, label, icon: Icon }) => (
        <Button
          key={path}
          variant={isActive(path) ? "default" : "ghost"}
          size="sm"
          onClick={() => navigate(path)}
          className="flex items-center gap-2"
        >
          <Icon className="h-4 w-4" />
          {label}
        </Button>
      ))}
    </nav>
  );
}