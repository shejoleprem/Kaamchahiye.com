import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import workerIcon from '@assets/generated_images/Labour_worker_icon_illustration_c889651e.png';
import hirerIcon from '@assets/generated_images/Business_hirer_icon_illustration_36fa0539.png';
import { Briefcase, Hammer } from 'lucide-react';

export default function Welcome() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-3">
            KaamChahiye.com
          </h1>
          <p className="text-lg text-muted-foreground">
            Find Work. Find Workers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card
            data-testid="card-need-work"
            className="p-8 hover-elevate active-elevate-2 cursor-pointer"
            onClick={() => setLocation('/login?role=labour')}
          >
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-32 h-32 flex items-center justify-center">
                <img src={workerIcon} alt="Worker" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Hammer className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">I Need Work</h2>
                </div>
                <p className="text-base text-muted-foreground">
                  Find daily wage jobs near you
                </p>
              </div>
            </div>
          </Card>

          <Card
            data-testid="card-need-workers"
            className="p-8 hover-elevate active-elevate-2 cursor-pointer"
            onClick={() => setLocation('/login?role=hirer')}
          >
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-32 h-32 flex items-center justify-center">
                <img src={hirerIcon} alt="Hirer" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Briefcase className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">I Need Workers</h2>
                </div>
                <p className="text-base text-muted-foreground">
                  Hire skilled workers quickly
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
