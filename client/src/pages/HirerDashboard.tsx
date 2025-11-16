import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { getJobsByHirer } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import JobCard from '@/components/JobCard';
import BottomNav from '@/components/BottomNav';
import SkeletonJobCard from '@/components/SkeletonJobCard';
import { useLocation } from 'wouter';

export default function HirerDashboard() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('active');

  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ['/api/jobs', 'hirer', user?.profileId],
    queryFn: () => getJobsByHirer(user?.profileId || ''),
    enabled: !!user?.profileId,
  });

  const activeJobs = jobs.filter((job) => job.status === 'active');
  const closedJobs = jobs.filter((job) => job.status === 'closed');

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="bg-card border-b border-card-border p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-foreground">My Jobs</h1>
            <Button
              data-testid="button-post-job"
              onClick={() => setLocation('/hirer/post')}
              size="lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Post Job
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full">
              <TabsTrigger value="active" className="flex-1" data-testid="tab-active">
                Active Jobs
              </TabsTrigger>
              <TabsTrigger value="closed" className="flex-1" data-testid="tab-closed">
                Closed Jobs
              </TabsTrigger>
            </TabsList>
          </Tabs>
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
          <Tabs value={activeTab}>
            <TabsContent value="active" className="mt-0">
              <div className="grid gap-4 md:grid-cols-2">
                {activeJobs.map((job) => (
                  <div key={job.id} className="relative">
                    <JobCard
                      {...job}
                      showApplyButton={false}
                      onViewDetails={() => setLocation(`/hirer/applicants/${job.id}`)}
                    />
                  </div>
                ))}
              </div>

              {activeJobs.length === 0 && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground text-lg mb-4">No active jobs</p>
                  <Button onClick={() => setLocation('/hirer/post')}>
                    <Plus className="w-5 h-5 mr-2" />
                    Post Your First Job
                  </Button>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="closed" className="mt-0">
              <div className="grid gap-4 md:grid-cols-2">
                {closedJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    {...job}
                    showApplyButton={false}
                    onViewDetails={() => setLocation(`/hirer/applicants/${job.id}`)}
                  />
                ))}
              </div>

              {closedJobs.length === 0 && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground text-lg">No closed jobs</p>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
