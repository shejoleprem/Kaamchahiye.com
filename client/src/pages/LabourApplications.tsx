import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import BottomNav from '@/components/BottomNav';
import { useLocation } from 'wouter';

// TODO: Remove mock data
const mockApplications = [
  {
    id: '1',
    jobTitle: 'Construction Worker Needed',
    location: 'Mumbai, Andheri',
    wage: '500/day',
    status: 'pending' as const,
    appliedDate: '2 days ago',
  },
  {
    id: '2',
    jobTitle: 'House Cleaning Required',
    location: 'Mumbai, Bandra',
    wage: '400/day',
    status: 'accepted' as const,
    appliedDate: '1 week ago',
  },
  {
    id: '3',
    jobTitle: 'Delivery Partner',
    location: 'Mumbai, Powai',
    wage: '600/day',
    status: 'rejected' as const,
    appliedDate: '3 days ago',
  },
];

export default function LabourApplications() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('all');

  const filteredApplications = mockApplications.filter((app) => {
    if (activeTab === 'all') return true;
    return app.status === activeTab;
  });

  const statusColors = {
    pending: 'secondary',
    accepted: 'default',
    rejected: 'destructive',
  } as const;

  const statusLabels = {
    pending: 'Pending',
    accepted: 'Hired',
    rejected: 'Rejected',
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="bg-card border-b border-card-border p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button
              data-testid="button-back"
              variant="ghost"
              size="icon"
              onClick={() => setLocation('/labour/dashboard')}
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-2xl font-bold text-foreground">My Applications</h1>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
              <TabsTrigger value="pending" data-testid="tab-pending">Pending</TabsTrigger>
              <TabsTrigger value="accepted" data-testid="tab-accepted">Hired</TabsTrigger>
              <TabsTrigger value="rejected" data-testid="tab-rejected">Rejected</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <div className="space-y-4">
          {filteredApplications.map((app) => (
            <Card
              key={app.id}
              data-testid={`card-application-${app.id}`}
              className="p-6 hover-elevate cursor-pointer"
              onClick={() => console.log('View application:', app.id)}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1">{app.jobTitle}</h3>
                    <p className="text-sm text-muted-foreground">{app.location}</p>
                  </div>
                  <Badge variant={statusColors[app.status]} className="text-xs">
                    {statusLabels[app.status]}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-primary font-semibold">{app.wage}</span>
                  <span className="text-muted-foreground">Applied {app.appliedDate}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">No applications found</p>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
