import BottomNav from '../BottomNav';
import { AuthProvider } from '@/contexts/AuthContext';

export default function BottomNavExample() {
  return (
    <AuthProvider>
      <div className="h-screen flex flex-col">
        <div className="flex-1 p-4 bg-background">
          <p className="text-muted-foreground">Page content here</p>
        </div>
        <BottomNav />
      </div>
    </AuthProvider>
  );
}
