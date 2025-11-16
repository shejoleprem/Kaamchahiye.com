import { MapPin, Calendar, Briefcase, Users, IndianRupee } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface JobCardProps {
  id: string;
  title: string;
  category: string;
  location: string;
  wage: string;
  workersNeeded: number;
  workersHired: number;
  startDate: string;
  onApply?: () => void;
  onViewDetails?: () => void;
  showApplyButton?: boolean;
}

export default function JobCard({
  id,
  title,
  category,
  location,
  wage,
  workersNeeded,
  workersHired,
  startDate,
  onApply,
  onViewDetails,
  showApplyButton = true,
}: JobCardProps) {
  const spotsLeft = workersNeeded - workersHired;
  const isUrgent = spotsLeft <= 2 && spotsLeft > 0;

  return (
    <Card
      data-testid={`card-job-${id}`}
      className="p-6 hover-elevate cursor-pointer"
      onClick={onViewDetails}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-foreground mb-1">{title}</h3>
            <Badge variant="secondary" className="text-sm">
              <Briefcase className="w-3 h-3 mr-1" />
              {category}
            </Badge>
          </div>
          {isUrgent && (
            <Badge variant="destructive" className="text-xs">
              Urgent
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{startDate}</span>
          </div>
          <div className="flex items-center gap-2 text-primary font-semibold">
            <IndianRupee className="w-4 h-4 flex-shrink-0" />
            <span>{wage}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4 flex-shrink-0" />
            <span>{spotsLeft} spots left</span>
          </div>
        </div>

        {showApplyButton && onApply && (
          <Button
            data-testid={`button-apply-${id}`}
            onClick={(e) => {
              e.stopPropagation();
              onApply();
            }}
            size="lg"
            className="w-full"
          >
            Apply Now
          </Button>
        )}
      </div>
    </Card>
  );
}
