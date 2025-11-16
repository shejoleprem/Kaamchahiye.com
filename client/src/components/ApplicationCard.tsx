import { User as UserIcon, Phone, MapPin, Briefcase } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ApplicationCardProps {
  id: string;
  applicantName: string;
  applicantPhoto?: string;
  skills: string[];
  location: string;
  phone?: string;
  status: 'pending' | 'accepted' | 'rejected';
  onAccept?: () => void;
  onReject?: () => void;
  showActions?: boolean;
}

export default function ApplicationCard({
  id,
  applicantName,
  applicantPhoto,
  skills,
  location,
  phone,
  status,
  onAccept,
  onReject,
  showActions = true,
}: ApplicationCardProps) {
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
    <Card data-testid={`card-application-${id}`} className="p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={applicantPhoto} />
            <AvatarFallback>
              <UserIcon className="w-8 h-8" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-foreground mb-1">{applicantName}</h3>
            <Badge variant={statusColors[status]} className="text-xs">
              {statusLabels[status]}
            </Badge>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{skills.join(', ')}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          {phone && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span>{phone}</span>
            </div>
          )}
        </div>

        {showActions && status === 'pending' && (
          <div className="flex gap-3">
            <Button
              data-testid={`button-accept-${id}`}
              onClick={onAccept}
              className="flex-1"
            >
              Accept
            </Button>
            <Button
              data-testid={`button-reject-${id}`}
              onClick={onReject}
              variant="outline"
              className="flex-1"
            >
              Reject
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
