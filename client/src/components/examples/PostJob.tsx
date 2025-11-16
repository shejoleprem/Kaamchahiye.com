import PostJob from '../../pages/PostJob';
import { AuthProvider } from '@/contexts/AuthContext';

export default function PostJobExample() {
  return (
    <AuthProvider>
      <PostJob />
    </AuthProvider>
  );
}
