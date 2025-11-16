import { Home, Briefcase, FileText, User } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';

export default function BottomNav() {
  const [location] = useLocation();
  const { user } = useAuth();

  if (!user) return null;

  const labourLinks = [
    { path: '/labour/dashboard', icon: Home, label: 'Browse' },
    { path: '/labour/applications', icon: FileText, label: 'Applications' },
    { path: '/labour/profile', icon: User, label: 'Profile' },
  ];

  const hirerLinks = [
    { path: '/hirer/dashboard', icon: Home, label: 'Jobs' },
    { path: '/hirer/post', icon: Briefcase, label: 'Post' },
    { path: '/hirer/profile', icon: User, label: 'Profile' },
  ];

  const links = user.role === 'labour' ? labourLinks : hirerLinks;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-card-border z-50">
      <div className="flex items-center justify-around h-full max-w-2xl mx-auto px-2">
        {links.map(({ path, icon: Icon, label }) => {
          const isActive = location === path;
          return (
            <Link key={path} href={path}>
              <button
                data-testid={`nav-${label.toLowerCase()}`}
                className={`flex flex-col items-center justify-center gap-1 min-w-[70px] py-2 px-3 rounded-lg hover-elevate active-elevate-2 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
