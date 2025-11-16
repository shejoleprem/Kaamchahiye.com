import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import ApplicationCard from '@/components/ApplicationCard';
import BottomNav from '@/components/BottomNav';

// TODO: Remove mock data
const mockJobDetails = {
  title: 'Construction Worker Needed',
  location: 'Mumbai, Andheri',
  wage: '500/day',
  workersNeeded: 5,
  workersHired: 2,
};

type ApplicantStatus = 'pending' | 'accepted' | 'rejected';

interface Applicant {
  id: string;
  applicantName: string;
  skills: string[];
  location: string;
  phone: string;
  status: ApplicantStatus;
}

const mockApplicants: Applicant[] = [
  {
    id: '1',
    applicantName: 'Rajesh Kumar',
    skills: ['Construction', 'Painting'],
    location: 'Mumbai, Andheri',
    phone: '+91 98765 43210',
    status: 'pending',
  },
  {
    id: '2',
    applicantName: 'Amit Singh',
    skills: ['Plumbing', 'Electrical'],
    location: 'Mumbai, Andheri',
    phone: '+91 98765 43211',
    status: 'pending',
  },
  {
    id: '3',
    applicantName: 'Suresh Yadav',
    skills: ['Construction', 'Masonry'],
    location: 'Mumbai, Bandra',
    phone: '+91 98765 43212',
    status: 'accepted',
  },
  {
    id: '4',
    applicantName: 'Vikram Patel',
    skills: ['Carpentry'],
    location: 'Mumbai, Powai',
    phone: '+91 98765 43213',
    status: 'accepted',
  },
];

export default function ViewApplicants() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [applicants, setApplicants] = useState(mockApplicants);

  const handleAccept = (applicantId: string) => {
    // TODO: Replace with actual API call
    console.log('Accept applicant:', applicantId);
    setApplicants((prev) =>
      prev.map((app) =>
        app.id === applicantId ? { ...app, status: 'accepted' as ApplicantStatus } : app
      )
    );
    toast({
      title: 'Applicant Hired',
      description: 'The worker has been notified.',
    });
  };

  const handleReject = (applicantId: string) => {
    // TODO: Replace with actual API call
    console.log('Reject applicant:', applicantId);
    setApplicants((prev) =>
      prev.map((app) =>
        app.id === applicantId ? { ...app, status: 'rejected' as ApplicantStatus } : app
      )
    );
    toast({
      title: 'Applicant Rejected',
      description: 'The applicant has been notified.',
    });
  };

  const spotsLeft = mockJobDetails.workersNeeded - mockJobDetails.workersHired;

  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="bg-card border-b border-card-border p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button
              data-testid="button-back"
              variant="ghost"
              size="icon"
              onClick={() => setLocation('/hirer/dashboard')}
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Applicants</h1>
          </div>

          <Card className="p-4">
            <h2 className="text-lg font-bold text-foreground mb-2">
              {mockJobDetails.title}
            </h2>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{mockJobDetails.location}</span>
              <span className="text-primary font-semibold">{mockJobDetails.wage}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {spotsLeft} spots left • {applicants.length} applicants
            </p>
          </Card>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <div className="space-y-4">
          {applicants.map((applicant) => (
            <ApplicationCard
              key={applicant.id}
              {...applicant}
              onAccept={() => handleAccept(applicant.id)}
              onReject={() => handleReject(applicant.id)}
            />
          ))}
        </div>

        {applicants.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">No applicants yet</p>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
