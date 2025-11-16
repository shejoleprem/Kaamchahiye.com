import { useState } from 'react';
import { Plus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import JobCard from '@/components/JobCard';
import BottomNav from '@/components/BottomNav';
import { useLocation } from 'wouter';

// TODO: Remove mock data
const mockActiveJobs = [
  {
    id: '1',
    title: 'Construction Worker Needed',
    category: 'Construction',
    location: 'Mumbai, Andheri',
    wage: '500/day',
    workersNeeded: 5,
    workersHired: 3,
    startDate: 'Tomorrow',
    applicantsCount: 8,
  },
  {
    id: '2',
    title: 'House Cleaning Required',
    category: 'Cleaning',
    location: 'Mumbai, Bandra',
    wage: '400/day',
    workersNeeded: 2,
    workersHired: 0,
    startDate: 'Today',
    applicantsCount: 5,
  },
];

const mockClosedJobs = [
  {
    id: '3',
    title: 'Delivery Partner',
    category: 'Delivery',
    location: 'Mumbai, Powai',
    wage: '600/day',
    workersNeeded: 10,
    workersHired: 10,
    startDate: '15 Jan',
    applicantsCount: 15,
  },
];

export default function HirerDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('active');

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
        <Tabs value={activeTab}>
          <TabsContent value="active" className="mt-0">
            <div className="grid gap-4 md:grid-cols-2">
              {mockActiveJobs.map((job) => (
                <div key={job.id} className="relative">
                  <JobCard
                    {...job}
                    showApplyButton={false}
                    onViewDetails={() => console.log('View applicants:', job.id)}
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="gap-1">
                      <Users className="w-3 h-3" />
                      {job.applicantsCount}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>

            {mockActiveJobs.length === 0 && (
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
              {mockClosedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  {...job}
                  showApplyButton={false}
                  onViewDetails={() => console.log('View details:', job.id)}
                />
              ))}
            </div>

            {mockClosedJobs.length === 0 && (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground text-lg">No closed jobs</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
