import { useState } from 'react';
import { Building, MapPin, User as UserIcon, LogOut, Edit, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import ConfirmDialog from '@/components/ConfirmDialog';
import BottomNav from '@/components/BottomNav';

export default function HirerProfile() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  // TODO: Remove mock data
  const [profile, setProfile] = useState({
    name: user?.name || 'Demo Company',
    phone: user?.phone || '+91 98765 43210',
    companyName: 'ABC Construction Co.',
    location: 'Mumbai, Andheri',
    contactPerson: 'Rajesh Sharma',
  });

  const handleSave = async () => {
    setIsSaving(true);
    
    // TODO: Replace with actual API call - simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Save profile:', profile);
    toast({
      title: 'Profile Updated! ✓',
      description: 'Your profile has been saved successfully.',
    });
    setIsSaving(false);
    setIsEditing(false);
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
          <h1 className="text-2xl font-bold text-foreground">Company Profile</h1>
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
                <Building className="w-12 h-12" />
              </AvatarFallback>
            </Avatar>
            {!isEditing && (
              <h2 className="text-2xl font-bold text-foreground">{profile.companyName}</h2>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="text-base font-medium">Company Name</Label>
                <Input
                  id="companyName"
                  data-testid="input-company-name"
                  value={profile.companyName}
                  onChange={(e) => setProfile({ ...profile, companyName: e.target.value })}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPerson" className="text-base font-medium">Contact Person</Label>
                <Input
                  id="contactPerson"
                  data-testid="input-contact-person"
                  value={profile.contactPerson}
                  onChange={(e) => setProfile({ ...profile, contactPerson: e.target.value })}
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

              <div className="flex gap-3">
                <Button
                  data-testid="button-save"
                  onClick={handleSave}
                  className="flex-1"
                  size="lg"
                  disabled={isSaving}
                >
                  {isSaving ? (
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
                  disabled={isSaving}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-muted-foreground">
                <UserIcon className="w-5 h-5 flex-shrink-0" />
                <span className="text-base">{profile.contactPerson}</span>
              </div>

              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span className="text-base">{profile.location}</span>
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
