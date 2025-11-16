import HirerDashboard from '../../pages/HirerDashboard';
import { AuthProvider } from '@/contexts/AuthContext';

export default function HirerDashboardExample() {
  return (
    <AuthProvider>
      <HirerDashboard />
    </AuthProvider>
  );
}
