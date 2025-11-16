import LabourDashboard from '../../pages/LabourDashboard';
import { AuthProvider } from '@/contexts/AuthContext';

export default function LabourDashboardExample() {
  return (
    <AuthProvider>
      <LabourDashboard />
    </AuthProvider>
  );
}
