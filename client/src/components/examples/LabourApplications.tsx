import LabourApplications from '../../pages/LabourApplications';
import { AuthProvider } from '@/contexts/AuthContext';

export default function LabourApplicationsExample() {
  return (
    <AuthProvider>
      <LabourApplications />
    </AuthProvider>
  );
}
