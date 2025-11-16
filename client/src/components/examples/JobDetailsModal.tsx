import { useState } from 'react';
import JobDetailsModal from '../JobDetailsModal';
import { Button } from '@/components/ui/button';
import constructionImg from '@assets/generated_images/Construction_category_image_d9faf4ba.png';

export default function JobDetailsModalExample() {
  const [open, setOpen] = useState(false);

  const mockJob = {
    id: '1',
    title: 'Construction Worker Needed',
    category: 'Construction',
    location: 'Mumbai, Andheri',
    wage: '500/day',
    workersNeeded: 5,
    workersHired: 3,
    startDate: 'Tomorrow',
    duration: '2 weeks',
    description: 'We are looking for experienced construction workers for a residential building project. Must have basic tools and 2+ years of experience.',
    image: constructionImg,
  };

  return (
    <div className="p-4 bg-background">
      <Button onClick={() => setOpen(true)}>Open Job Details</Button>
      <JobDetailsModal
        open={open}
        onOpenChange={setOpen}
        job={mockJob}
        onApply={() => console.log('Applied!')}
      />
    </div>
  );
}
