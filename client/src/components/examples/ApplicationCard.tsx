import ApplicationCard from '../ApplicationCard';

export default function ApplicationCardExample() {
  return (
    <div className="p-4 bg-background space-y-4">
      <ApplicationCard
        id="1"
        applicantName="Rajesh Kumar"
        skills={['Construction', 'Painting']}
        location="Mumbai, Andheri"
        phone="+91 98765 43210"
        status="pending"
        onAccept={() => console.log('Accept clicked')}
        onReject={() => console.log('Reject clicked')}
      />
      <ApplicationCard
        id="2"
        applicantName="Amit Singh"
        skills={['Plumbing', 'Electrical']}
        location="Delhi, Rohini"
        status="accepted"
        showActions={false}
      />
    </div>
  );
}
