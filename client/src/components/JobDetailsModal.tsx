import { MapPin, Calendar, Briefcase, Users, IndianRupee, Clock, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface JobDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job: {
    id: string;
    title: string;
    category: string;
    location: string;
    wage: string;
    workersNeeded: number;
    workersHired: number;
    startDate: string;
    duration?: string;
    description?: string;
    image?: string;
  };
  onApply?: () => void;
  showApplyButton?: boolean;
}

export default function JobDetailsModal({
  open,
  onOpenChange,
  job,
  onApply,
  showApplyButton = true,
}: JobDetailsModalProps) {
  const spotsLeft = job.workersNeeded - job.workersHired;
  const isUrgent = spotsLeft <= 2 && spotsLeft > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold pr-8">{job.title}</DialogTitle>
        </DialogHeader>

        {job.image && (
          <div className="w-full h-48 rounded-lg overflow-hidden bg-muted">
            <img src={job.image} alt={job.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-base">
              <Briefcase className="w-4 h-4 mr-1" />
              {job.category}
            </Badge>
            {isUrgent && (
              <Badge variant="destructive">Urgent Hiring</Badge>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
              <MapPin className="w-5 h-5 flex-shrink-0 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground mb-1">Location</p>
                <p className="font-medium">{job.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
              <IndianRupee className="w-5 h-5 flex-shrink-0 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground mb-1">Wage</p>
                <p className="font-medium text-primary">{job.wage}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
              <Calendar className="w-5 h-5 flex-shrink-0 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground mb-1">Start Date</p>
                <p className="font-medium">{job.startDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
              <Users className="w-5 h-5 flex-shrink-0 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground mb-1">Workers Needed</p>
                <p className="font-medium">{spotsLeft} spots left</p>
              </div>
            </div>

            {job.duration && (
              <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 col-span-2">
                <Clock className="w-5 h-5 flex-shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Duration</p>
                  <p className="font-medium">{job.duration}</p>
                </div>
              </div>
            )}
          </div>

          {job.description && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Job Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {job.description || 'We are looking for reliable workers to join our team. Good pay and flexible working hours. Experience preferred but not required.'}
                </p>
              </div>
            </>
          )}

          {showApplyButton && onApply && (
            <>
              <Separator />
              <div className="flex gap-3">
                <Button
                  data-testid="button-apply-modal"
                  onClick={() => {
                    onApply();
                    onOpenChange(false);
                  }}
                  size="lg"
                  className="flex-1"
                >
                  Apply for This Job
                </Button>
                <Button
                  data-testid="button-close-modal"
                  onClick={() => onOpenChange(false)}
                  variant="outline"
                  size="lg"
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
