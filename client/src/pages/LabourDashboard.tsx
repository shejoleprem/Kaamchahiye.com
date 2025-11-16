import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { getAllJobs, applyToJob } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';
import type { Job } from '@shared/schema';
import JobCard from '@/components/JobCard';
import JobDetailsModal from '@/components/JobDetailsModal';
import ConfirmDialog from '@/components/ConfirmDialog';
import SkeletonJobCard from '@/components/SkeletonJobCard';
import BottomNav from '@/components/BottomNav';
import constructionImg from '@assets/generated_images/Construction_category_image_d9faf4ba.png';
import cleaningImg from '@assets/generated_images/Cleaning_category_image_86991f0b.png';
import deliveryImg from '@assets/generated_images/Delivery_category_image_e7576469.png';
import agricultureImg from '@assets/generated_images/Agriculture_category_image_0d351b86.png';

const categoryImages: Record<string, string> = {
  Construction: constructionImg,
  Cleaning: cleaningImg,
  Delivery: deliveryImg,
  Agriculture: agricultureImg,
};

export default function LabourDashboard() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState('all');
  const [location, setLocation] = useState('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobToApply, setJobToApply] = useState<string | null>(null);

  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ['/api/jobs'],
    queryFn: () => getAllJobs(),
  });

  const applyMutation = useMutation({
    mutationFn: (jobId: string) => applyToJob(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/jobs/applications'] });
      toast({
        title: 'Application Submitted! ✓',
        description: 'The hirer will review your application soon.',
      });
      setJobToApply(null);
      setSelectedJob(null);
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleApply = (jobId: string) => {
    setJobToApply(jobId);
  };

  const confirmApply = () => {
    if (jobToApply) {
      applyMutation.mutate(jobToApply);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'all' || job.category === category;
    const matchesLocation = location === 'all' || job.location.includes(location);
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="sticky top-0 z-40 bg-card border-b border-card-border p-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-foreground mb-4">Find Work</h1>
          
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                data-testid="input-search"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 h-12 text-base"
              />
            </div>
            <Button
              data-testid="button-filters"
              variant="outline"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className="h-12 w-12 flex-shrink-0"
            >
              {showFilters ? <X className="w-5 h-5" /> : <SlidersHorizontal className="w-5 h-5" />}
            </Button>
          </div>

          {showFilters && (
            <Card className="mt-4 p-4">
              <div className="grid gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger data-testid="select-category" className="h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Construction">Construction</SelectItem>
                      <SelectItem value="Cleaning">Cleaning</SelectItem>
                      <SelectItem value="Delivery">Delivery</SelectItem>
                      <SelectItem value="Agriculture">Agriculture</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  <Select value={location} onValueChange={setLocation}>
                    <SelectTrigger data-testid="select-location" className="h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="Andheri">Andheri</SelectItem>
                      <SelectItem value="Bandra">Bandra</SelectItem>
                      <SelectItem value="Powai">Powai</SelectItem>
                      <SelectItem value="Kharadi">Kharadi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonJobCard key={i} />
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  id={job.id}
                  title={job.title}
                  category={job.category}
                  location={job.location}
                  wage={job.wage}
                  workersNeeded={job.workersNeeded}
                  workersHired={job.workersHired}
                  startDate={job.startDate}
                  onApply={() => handleApply(job.id)}
                  onViewDetails={() => setSelectedJob(job)}
                />
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No jobs found</p>
                <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters</p>
              </div>
            )}
          </>
        )}
      </main>

      {selectedJob && (
        <JobDetailsModal
          open={!!selectedJob}
          onOpenChange={(open) => !open && setSelectedJob(null)}
          job={{
            ...selectedJob,
            duration: selectedJob.duration || undefined,
            description: selectedJob.description || undefined,
            image: categoryImages[selectedJob.category],
          }}
          onApply={() => handleApply(selectedJob.id)}
        />
      )}

      <ConfirmDialog
        open={!!jobToApply}
        onOpenChange={(open) => !open && setJobToApply(null)}
        title="Apply for this job?"
        description="Are you sure you want to apply? The hirer will see your profile and contact you if selected."
        confirmText="Yes, Apply"
        onConfirm={confirmApply}
      />

      <BottomNav />
    </div>
  );
}
