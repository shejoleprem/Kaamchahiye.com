import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import JobCard from '@/components/JobCard';
import BottomNav from '@/components/BottomNav';
import constructionImg from '@assets/generated_images/Construction_category_image_d9faf4ba.png';
import cleaningImg from '@assets/generated_images/Cleaning_category_image_86991f0b.png';
import deliveryImg from '@assets/generated_images/Delivery_category_image_e7576469.png';
import agricultureImg from '@assets/generated_images/Agriculture_category_image_0d351b86.png';

// TODO: Remove mock data
const mockJobs = [
  {
    id: '1',
    title: 'Construction Worker Needed',
    category: 'Construction',
    location: 'Mumbai, Andheri',
    wage: '500/day',
    workersNeeded: 5,
    workersHired: 3,
    startDate: 'Tomorrow',
    image: constructionImg,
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
    image: cleaningImg,
  },
  {
    id: '3',
    title: 'Delivery Partner',
    category: 'Delivery',
    location: 'Mumbai, Powai',
    wage: '600/day',
    workersNeeded: 10,
    workersHired: 8,
    startDate: '15 Jan',
    image: deliveryImg,
  },
  {
    id: '4',
    title: 'Farm Helper',
    category: 'Agriculture',
    location: 'Pune, Kharadi',
    wage: '450/day',
    workersNeeded: 3,
    workersHired: 1,
    startDate: '20 Jan',
    image: agricultureImg,
  },
];

export default function LabourDashboard() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState('all');
  const [location, setLocation] = useState('all');

  const handleApply = (jobId: string) => {
    // TODO: Replace with actual API call
    console.log('Apply to job:', jobId);
    toast({
      title: 'Application Submitted',
      description: 'The hirer will review your application soon.',
    });
  };

  const filteredJobs = mockJobs.filter((job) => {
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
        <div className="grid gap-4 md:grid-cols-2">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              {...job}
              onApply={() => handleApply(job.id)}
              onViewDetails={() => console.log('View details:', job.id)}
            />
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No jobs found</p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
