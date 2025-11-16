import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { User as UserIcon, MapPin, Briefcase, LogOut, Edit, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { updateLabourProfile } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';
import ConfirmDialog from '@/components/ConfirmDialog';
import BottomNav from '@/components/BottomNav';

export default function LabourProfile() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  const [profile, setProfile] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: '',
    skills: [] as string[],
    experience: '',
    availability: '',
  });

  const updateProfileMutation = useMutation({
    mutationFn: (data: any) => updateLabourProfile(user?.profileId || '', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/labour'] });
      toast({
        title: 'Profile Updated! ✓',
        description: 'Your profile has been saved successfully.',
      });
      setIsEditing(false);
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleSave = () => {
    if (!user?.profileId) {
      toast({
        title: 'Error',
        description: 'User profile not found',
        variant: 'destructive',
      });
      return;
    }

    updateProfileMutation.mutate({
      location: profile.location,
      skills: profile.skills,
      experience: profile.experience,
      availability: profile.availability,
    });
  };

  const handleLogout = () => {
    logout();
    toast({
      title: 'Logged Out',
      description: 'See you soon!',
    });
    setLocation('/');
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="bg-card border-b border-card-border p-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
          {!isEditing && (
            <Button
              data-testid="button-edit"
              variant="outline"
              size="icon"
              onClick={() => setIsEditing(true)}
            >
              <Edit className="w-5 h-5" />
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <Card className="p-6">
          <div className="flex flex-col items-center mb-6">
            <Avatar className="w-24 h-24 mb-4">
              <AvatarImage src="" />
              <AvatarFallback>
                <UserIcon className="w-12 h-12" />
              </AvatarFallback>
            </Avatar>
            {!isEditing && (
              <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-medium">Name</Label>
                <Input
                  id="name"
                  data-testid="input-name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base font-medium">Phone</Label>
                <Input
                  id="phone"
                  data-testid="input-phone"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="text-base font-medium">Location</Label>
                <Input
                  id="location"
                  data-testid="input-location"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience" className="text-base font-medium">Experience</Label>
                <Input
                  id="experience"
                  data-testid="input-experience"
                  value={profile.experience}
                  onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                  className="h-12 text-base"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  data-testid="button-save"
                  onClick={handleSave}
                  className="flex-1"
                  size="lg"
                  disabled={updateProfileMutation.isPending}
                >
                  {updateProfileMutation.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </Button>
                <Button
                  data-testid="button-cancel"
                  onClick={() => setIsEditing(false)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                  disabled={updateProfileMutation.isPending}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span className="text-base">{profile.location}</span>
              </div>

              <div className="flex items-center gap-3 text-muted-foreground">
                <Briefcase className="w-5 h-5 flex-shrink-0" />
                <span className="text-base">{profile.experience} experience</span>
              </div>

              <div>
                <h3 className="text-base font-medium mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <Button
                  data-testid="button-logout"
                  onClick={() => setShowLogoutConfirm(true)}
                  variant="destructive"
                  className="w-full"
                  size="lg"
                >
                  <LogOut className="w-5 h-5 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          )}
        </Card>
      </main>

      <ConfirmDialog
        open={showLogoutConfirm}
        onOpenChange={setShowLogoutConfirm}
        title="Logout?"
        description="Are you sure you want to logout? You'll need to login again to access your account."
        confirmText="Yes, Logout"
        variant="destructive"
        onConfirm={handleLogout}
      />

      <BottomNav />
    </div>
  );
}
