import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Phone, Lock, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import * as api from '@/lib/api';

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const role = (urlParams.get('role') || 'labour') as 'labour' | 'hirer';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      if (isLogin) {
        const response = await api.login(phone, password);
        login(response.user as any, response.token);
        toast({
          title: 'Login Successful! ✓',
          description: `Welcome back ${response.user.name}!`,
        });
        
        if (response.user.role === 'labour') {
          setLocation('/labour/dashboard');
        } else {
          setLocation('/hirer/dashboard');
        }
      } else {
        const response = await api.register({
          name,
          phone,
          password,
          role,
        });
        
        login(response.user as any, response.token);
        
        toast({
          title: 'Account Created! ✓',
          description: `Welcome ${response.user.name}!`,
        });
        
        if (response.user.role === 'labour') {
          setLocation('/labour/dashboard');
        } else {
          setLocation('/hirer/dashboard');
        }
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Something went wrong',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-6 bg-background">
      <Button
        data-testid="button-back"
        variant="ghost"
        size="icon"
        onClick={() => setLocation('/')}
        className="self-start mb-6"
      >
        <ArrowLeft className="w-6 h-6" />
      </Button>

      <div className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isLogin ? 'Login' : 'Sign Up'}
            </h1>
            <p className="text-base text-muted-foreground">
              {role === 'labour' ? 'Find work near you' : 'Hire workers today'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-medium">
                  Full Name
                </Label>
                <Input
                  id="name"
                  data-testid="input-name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-12 text-lg"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-medium">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="phone"
                  data-testid="input-phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="pl-11 h-12 text-lg"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-base font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  data-testid="input-password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pl-11 h-12 text-lg"
                />
              </div>
            </div>

            <Button
              data-testid="button-submit"
              type="submit"
              size="lg"
              className="w-full text-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  {isLogin ? 'Logging in...' : 'Creating account...'}
                </>
              ) : (
                isLogin ? 'Login' : 'Create Account'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              data-testid="button-toggle-mode"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline text-base"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : 'Already have an account? Login'}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
