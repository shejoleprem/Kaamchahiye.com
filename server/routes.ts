import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema,
  insertLabourProfileSchema,
  insertHirerProfileSchema,
  insertJobSchema,
  insertApplicationSchema,
} from "@shared/schema";
import { z } from "zod";

// Simple JWT-like token generation (use proper JWT in production)
function generateToken(userId: string): string {
  return Buffer.from(JSON.stringify({ userId, timestamp: Date.now() })).toString('base64');
}

function verifyToken(token: string): { userId: string } | null {
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
    return decoded;
  } catch {
    return null;
  }
}

// Auth middleware
function authMiddleware(req: Request, res: Response, next: Function) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid token' });
  }
  
  (req as any).userId = decoded.userId;
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // ========== USER / AUTH ROUTES ==========
  
  // Register
  app.post('/api/users/register', async (req: Request, res: Response) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      const existing = await storage.getUserByPhone(data.phone);
      if (existing) {
        return res.status(400).json({ error: 'Phone number already registered' });
      }
      
      const user = await storage.createUser(data);
      const token = generateToken(user.id);
      
      // Auto-create profile
      let profileId;
      if (user.role === 'labour') {
        const profile = await storage.createLabourProfile({
          userId: user.id,
          skills: [],
          location: '',
        });
        profileId = profile.id;
      } else {
        const profile = await storage.createHirerProfile({
          userId: user.id,
          location: '',
        });
        profileId = profile.id;
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json({ 
        user: { ...userWithoutPassword, profileId }, 
        token 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation error', details: error.errors });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Login
  app.post('/api/users/login', async (req: Request, res: Response) => {
    try {
      const { phone, password } = req.body;
      
      const user = await storage.getUserByPhone(phone);
      if (!user || user.password !== password) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      const token = generateToken(user.id);
      const { password: _, ...userWithoutPassword } = user;
      
      // Get profile ID if exists, create if not
      let profileId;
      if (user.role === 'labour') {
        let profile = await storage.getLabourProfileByUserId(user.id);
        if (!profile) {
          profile = await storage.createLabourProfile({
            userId: user.id,
            skills: [],
            location: '',
          });
        }
        profileId = profile.id;
      } else {
        let profile = await storage.getHirerProfileByUserId(user.id);
        if (!profile) {
          profile = await storage.createHirerProfile({
            userId: user.id,
            location: '',
          });
        }
        profileId = profile.id;
      }
      
      res.json({ 
        user: { ...userWithoutPassword, profileId }, 
        token 
      });
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get user by ID
  app.get('/api/users/:userId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const user = await storage.getUser(req.params.userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // ========== LABOUR PROFILE ROUTES ==========
  
  // Create labour profile
  app.post('/api/labour', authMiddleware, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId;
      
      const existing = await storage.getLabourProfileByUserId(userId);
      if (existing) {
        return res.json(existing);
      }
      
      const data = insertLabourProfileSchema.parse({ ...req.body, userId });
      const profile = await storage.createLabourProfile(data);
      res.json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation error', details: error.errors });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get labour profile
  app.get('/api/labour/:labourId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const profile = await storage.getLabourProfile(req.params.labourId);
      if (!profile) {
        return res.status(404).json({ error: 'Profile not found' });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Update labour profile
  app.put('/api/labour/:labourId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const profile = await storage.updateLabourProfile(req.params.labourId, req.body);
      if (!profile) {
        return res.status(404).json({ error: 'Profile not found' });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get all labour profiles
  app.get('/api/labour', authMiddleware, async (req: Request, res: Response) => {
    try {
      const profiles = await storage.getAllLabourProfiles();
      res.json(profiles);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // ========== HIRER PROFILE ROUTES ==========
  
  // Create hirer profile
  app.post('/api/hirer/profile', authMiddleware, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId;
      
      const existing = await storage.getHirerProfileByUserId(userId);
      if (existing) {
        return res.json(existing);
      }
      
      const data = insertHirerProfileSchema.parse({ ...req.body, userId });
      const profile = await storage.createHirerProfile(data);
      res.json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation error', details: error.errors });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get hirer profile
  app.get('/api/hirer/profile/:hirerId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const profile = await storage.getHirerProfile(req.params.hirerId);
      if (!profile) {
        return res.status(404).json({ error: 'Profile not found' });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Update hirer profile
  app.patch('/api/hirer/profile/:hirerId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const profile = await storage.updateHirerProfile(req.params.hirerId, req.body);
      if (!profile) {
        return res.status(404).json({ error: 'Profile not found' });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get all hirer profiles
  app.get('/api/hirer/profile', authMiddleware, async (req: Request, res: Response) => {
    try {
      const profiles = await storage.getAllHirerProfiles();
      res.json(profiles);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // ========== JOB ROUTES ==========
  
  // Get all jobs
  app.get('/api/jobs', async (req: Request, res: Response) => {
    try {
      const jobs = await storage.getAllJobs();
      // Filter to only active jobs for public listing
      const activeJobs = jobs.filter(job => job.status === 'active');
      res.json(activeJobs);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get job by ID
  app.get('/api/jobs/:jobId', async (req: Request, res: Response) => {
    try {
      const job = await storage.getJob(req.params.jobId);
      if (!job) {
        return res.status(404).json({ error: 'Job not found' });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Create job
  app.post('/api/jobs/create', authMiddleware, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId;
      
      // Get hirer profile to use as hirerId
      const hirerProfile = await storage.getHirerProfileByUserId(userId);
      if (!hirerProfile) {
        return res.status(400).json({ error: 'Hirer profile required' });
      }
      
      const data = insertJobSchema.parse({ ...req.body, hirerId: hirerProfile.id });
      const job = await storage.createJob(data);
      res.json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation error', details: error.errors });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get jobs by hirer
  app.get('/api/jobs/hirer/:hirerId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const jobs = await storage.getJobsByHirer(req.params.hirerId);
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Update job
  app.patch('/api/jobs/update/:jobId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const job = await storage.updateJob(req.params.jobId, req.body);
      if (!job) {
        return res.status(404).json({ error: 'Job not found' });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Close job
  app.patch('/api/jobs/close/:jobId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const job = await storage.closeJob(req.params.jobId);
      if (!job) {
        return res.status(404).json({ error: 'Job not found' });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Delete job
  app.delete('/api/jobs/delete/:jobId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const deleted = await storage.deleteJob(req.params.jobId);
      if (!deleted) {
        return res.status(404).json({ error: 'Job not found' });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // ========== APPLICATION ROUTES ==========
  
  // Apply to job
  app.post('/api/jobs/apply', authMiddleware, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId;
      
      // Get labour profile
      const labourProfile = await storage.getLabourProfileByUserId(userId);
      if (!labourProfile) {
        return res.status(400).json({ error: 'Labour profile required' });
      }
      
      const data = insertApplicationSchema.parse({ 
        ...req.body, 
        labourId: labourProfile.id 
      });
      
      // Check if already applied
      const existingApps = await storage.getApplicationsByJob(data.jobId);
      const alreadyApplied = existingApps.some(app => app.labourId === labourProfile.id);
      if (alreadyApplied) {
        return res.status(400).json({ error: 'Already applied to this job' });
      }
      
      const application = await storage.createApplication(data);
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation error', details: error.errors });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get applications for labour
  app.get('/api/jobs/applications/labour/:labourId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const applications = await storage.getApplicationsByLabour(req.params.labourId);
      
      // Enrich with job details
      const enriched = await Promise.all(
        applications.map(async (app) => {
          const job = await storage.getJob(app.jobId);
          return { ...app, job };
        })
      );
      
      res.json(enriched);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get applications for job
  app.get('/api/jobs/applications/hirer/:jobId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const applications = await storage.getApplicationsByJob(req.params.jobId);
      
      // Enrich with labour profile and user details
      const enriched = await Promise.all(
        applications.map(async (app) => {
          const labourProfile = await storage.getLabourProfile(app.labourId);
          let user;
          if (labourProfile) {
            user = await storage.getUser(labourProfile.userId);
          }
          return { ...app, labourProfile, user };
        })
      );
      
      res.json(enriched);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Update application status
  app.patch('/api/jobs/application/status/:applicationId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const application = await storage.updateApplicationStatus(req.params.applicationId, status);
      if (!application) {
        return res.status(404).json({ error: 'Application not found' });
      }
      res.json(application);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  // Get hired workers for job
  app.get('/api/jobs/hired/:jobId', authMiddleware, async (req: Request, res: Response) => {
    try {
      const hiredApps = await storage.getHiredWorkers(req.params.jobId);
      
      // Enrich with labour profile and user details
      const enriched = await Promise.all(
        hiredApps.map(async (app) => {
          const labourProfile = await storage.getLabourProfile(app.labourId);
          let user;
          if (labourProfile) {
            user = await storage.getUser(labourProfile.userId);
          }
          return { ...app, labourProfile, user };
        })
      );
      
      res.json(enriched);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
