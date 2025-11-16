import HirerProfile from '../../pages/HirerProfile';
import { AuthProvider } from '@/contexts/AuthContext';

export default function HirerProfileExample() {
  return (
    <AuthProvider>
      <HirerProfile />
    </AuthProvider>
  );
}
