import JobCard from '../JobCard';

export default function JobCardExample() {
  return (
    <div className="p-4 bg-background">
      <JobCard
        id="1"
        title="Construction Worker Needed"
        category="Construction"
        location="Mumbai, Andheri"
        wage="500/day"
        workersNeeded={5}
        workersHired={3}
        startDate="Tomorrow"
        onApply={() => console.log('Apply clicked')}
        onViewDetails={() => console.log('View details clicked')}
      />
    </div>
  );
}
