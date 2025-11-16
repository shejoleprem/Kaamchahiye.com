import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useLocation, useRoute } from 'wouter';
import { getJob, getJobApplications, updateApplicationStatus } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';
import ApplicationCard from '@/components/ApplicationCard';
import ConfirmDialog from '@/components/ConfirmDialog';
import BottomNav from '@/components/BottomNav';

export default function ViewApplicants() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute('/hirer/applicants/:jobId');
  const { toast } = useToast();
  const [actionApplicant, setActionApplicant] = useState<{ id: string; action: 'accept' | 'reject' } | null>(null);

  const jobId = params?.jobId || '';

  const { data: job } = useQuery({
    queryKey: ['/api/jobs', jobId],
    queryFn: () => getJob(jobId),
    enabled: !!jobId,
  });

  const { data: applications = [], isLoading } = useQuery({
    queryKey: ['/api/jobs/applications', 'hirer', jobId],
    queryFn: () => getJobApplications(jobId),
    enabled: !!jobId,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ applicationId, status }: { applicationId: string; status: string }) =>
      updateApplicationStatus(applicationId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/jobs/applications'] });
      queryClient.invalidateQueries({ queryKey: ['/api/jobs'] });
      toast({
        title: actionApplicant?.action === 'accept' ? 'Worker Hired! ✓' : 'Applicant Rejected',
        description: 'The worker has been notified.',
      });
      setActionApplicant(null);
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleAccept = (applicantId: string) => {
    setActionApplicant({ id: applicantId, action: 'accept' });
  };

  const handleReject = (applicantId: string) => {
    setActionApplicant({ id: applicantId, action: 'reject' });
  };

  const confirmAction = () => {
    if (!actionApplicant) return;

    const newStatus = actionApplicant.action === 'accept' ? 'accepted' : 'rejected';
    updateStatusMutation.mutate({
      applicationId: actionApplicant.id,
      status: newStatus,
    });
  };

  const spotsLeft = (job?.workersNeeded || 0) - (job?.workersHired || 0);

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

          {job && (
            <Card className="p-4">
              <h2 className="text-lg font-bold text-foreground mb-2">
                {job.title}
              </h2>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{job.location}</span>
                <span className="text-primary font-semibold">{job.wage}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {spotsLeft} spots left • {applications.length} applicants
              </p>
            </Card>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading applicants...</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {applications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  id={application.id}
                  applicantName={application.labourProfile?.user?.name || 'Unknown'}
                  skills={application.labourProfile?.skills || []}
                  location={application.labourProfile?.location || 'Unknown'}
                  phone={application.labourProfile?.user?.phone || 'N/A'}
                  status={application.status as 'pending' | 'accepted' | 'rejected'}
                  onAccept={() => handleAccept(application.id)}
                  onReject={() => handleReject(application.id)}
                />
              ))}
            </div>

            {applications.length === 0 && (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground text-lg">No applicants yet</p>
              </Card>
            )}
          </>
        )}
      </main>

      <ConfirmDialog
        open={!!actionApplicant}
        onOpenChange={(open) => !open && setActionApplicant(null)}
        title={actionApplicant?.action === 'accept' ? 'Hire this worker?' : 'Reject this applicant?'}
        description={
          actionApplicant?.action === 'accept'
            ? 'Are you sure you want to hire this worker? They will be notified immediately and added to your team.'
            : 'Are you sure you want to reject this applicant? They will be notified of your decision.'
        }
        confirmText={actionApplicant?.action === 'accept' ? 'Yes, Hire' : 'Yes, Reject'}
        variant={actionApplicant?.action === 'reject' ? 'destructive' : 'default'}
        onConfirm={confirmAction}
      />

      <BottomNav />
    </div>
  );
}
