import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { createJob } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';
import type { InsertJob } from '@shared/schema';
import BottomNav from '@/components/BottomNav';

export default function PostJob() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    wage: '',
    workersNeeded: '',
    startDate: '',
    duration: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Job title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.wage.trim()) newErrors.wage = 'Wage is required';
    if (!formData.workersNeeded || parseInt(formData.workersNeeded) < 1) {
      newErrors.workersNeeded = 'Must need at least 1 worker';
    }
    if (!formData.startDate.trim()) newErrors.startDate = 'Start date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const createJobMutation = useMutation({
    mutationFn: (data: InsertJob) => createJob(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/jobs'] });
      toast({
        title: 'Job Posted Successfully! ✓',
        description: 'Workers can now apply to your job.',
      });
      setLocation('/hirer/dashboard');
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: 'Please fix the errors',
        description: 'Some fields need your attention.',
        variant: 'destructive',
      });
      return;
    }

    if (!user?.profileId) {
      toast({
        title: 'Error',
        description: 'User profile not found',
        variant: 'destructive',
      });
      return;
    }

    const jobData: InsertJob = {
      hirerId: user.profileId,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      location: formData.location,
      wage: formData.wage,
      workersNeeded: parseInt(formData.workersNeeded),
      startDate: formData.startDate,
      duration: formData.duration || undefined,
    };

    createJobMutation.mutate(jobData);
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="bg-card border-b border-card-border p-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <Button
            data-testid="button-back"
            variant="ghost"
            size="icon"
            onClick={() => setLocation('/hirer/dashboard')}
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Post New Job</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-base font-medium">
                Job Title
              </Label>
              <Input
                id="title"
                data-testid="input-title"
                placeholder="e.g., Construction Worker Needed"
                value={formData.title}
                onChange={(e) => updateField('title', e.target.value)}
                required
                className={`h-12 text-base ${errors.title ? 'border-destructive' : ''}`}
              />
              {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-base font-medium">
                Category
              </Label>
              <Select value={formData.category} onValueChange={(val) => updateField('category', val)} required>
                <SelectTrigger id="category" data-testid="select-category" className="h-12">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Construction">Construction</SelectItem>
                  <SelectItem value="Cleaning">Cleaning</SelectItem>
                  <SelectItem value="Delivery">Delivery</SelectItem>
                  <SelectItem value="Agriculture">Agriculture</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-medium">
                Description
              </Label>
              <Textarea
                id="description"
                data-testid="input-description"
                placeholder="Describe the work..."
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
                required
                rows={4}
                className="text-base resize-none"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location" className="text-base font-medium">
                  Location
                </Label>
                <Input
                  id="location"
                  data-testid="input-location"
                  placeholder="e.g., Mumbai, Andheri"
                  value={formData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="wage" className="text-base font-medium">
                  Wage
                </Label>
                <Input
                  id="wage"
                  data-testid="input-wage"
                  placeholder="e.g., 500/day"
                  value={formData.wage}
                  onChange={(e) => updateField('wage', e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="workers" className="text-base font-medium">
                  Workers Needed
                </Label>
                <Input
                  id="workers"
                  data-testid="input-workers"
                  type="number"
                  min="1"
                  placeholder="e.g., 5"
                  value={formData.workersNeeded}
                  onChange={(e) => updateField('workersNeeded', e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="startDate" className="text-base font-medium">
                  Start Date
                </Label>
                <Input
                  id="startDate"
                  data-testid="input-start-date"
                  placeholder="e.g., Tomorrow, 15 Jan"
                  value={formData.startDate}
                  onChange={(e) => updateField('startDate', e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="text-base font-medium">
                Duration (Optional)
              </Label>
              <Input
                id="duration"
                data-testid="input-duration"
                placeholder="e.g., 1 week, 3 months"
                value={formData.duration}
                onChange={(e) => updateField('duration', e.target.value)}
                className="h-12 text-base"
              />
            </div>

            <Button
              data-testid="button-submit"
              type="submit"
              size="lg"
              className="w-full text-lg"
              disabled={createJobMutation.isPending}
            >
              {createJobMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Posting Job...
                </>
              ) : (
                'Post Job'
              )}
            </Button>
          </form>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
