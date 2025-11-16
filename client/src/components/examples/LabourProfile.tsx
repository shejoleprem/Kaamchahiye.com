import LabourProfile from '../../pages/LabourProfile';
import { AuthProvider } from '@/contexts/AuthContext';

export default function LabourProfileExample() {
  return (
    <AuthProvider>
      <LabourProfile />
    </AuthProvider>
  );
}
