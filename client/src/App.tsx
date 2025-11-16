import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import NotFound from "@/pages/not-found";
import Welcome from "@/pages/Welcome";
import Login from "@/pages/Login";
import LabourDashboard from "@/pages/LabourDashboard";
import LabourApplications from "@/pages/LabourApplications";
import LabourProfile from "@/pages/LabourProfile";
import HirerDashboard from "@/pages/HirerDashboard";
import PostJob from "@/pages/PostJob";
import ViewApplicants from "@/pages/ViewApplicants";
import HirerProfile from "@/pages/HirerProfile";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      <Route path="/login" component={Login} />
      
      {/* Labour Routes */}
      <Route path="/labour/dashboard" component={LabourDashboard} />
      <Route path="/labour/applications" component={LabourApplications} />
      <Route path="/labour/profile" component={LabourProfile} />
      
      {/* Hirer Routes */}
      <Route path="/hirer/dashboard" component={HirerDashboard} />
      <Route path="/hirer/post" component={PostJob} />
      <Route path="/hirer/applicants/:jobId" component={ViewApplicants} />
      <Route path="/hirer/profile" component={HirerProfile} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
