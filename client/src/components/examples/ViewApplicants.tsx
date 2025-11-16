import ViewApplicants from '../../pages/ViewApplicants';
import { AuthProvider } from '@/contexts/AuthContext';

export default function ViewApplicantsExample() {
  return (
    <AuthProvider>
      <ViewApplicants />
    </AuthProvider>
  );
}
