import { 
  type User, 
  type InsertUser,
  type LabourProfile,
  type InsertLabourProfile,
  type HirerProfile,
  type InsertHirerProfile,
  type Job,
  type InsertJob,
  type Application,
  type InsertApplication,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByPhone(phone: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  
  // Labour profile methods
  getLabourProfile(id: string): Promise<LabourProfile | undefined>;
  getLabourProfileByUserId(userId: string): Promise<LabourProfile | undefined>;
  createLabourProfile(profile: InsertLabourProfile): Promise<LabourProfile>;
  updateLabourProfile(id: string, updates: Partial<InsertLabourProfile>): Promise<LabourProfile | undefined>;
  getAllLabourProfiles(): Promise<LabourProfile[]>;
  
  // Hirer profile methods
  getHirerProfile(id: string): Promise<HirerProfile | undefined>;
  getHirerProfileByUserId(userId: string): Promise<HirerProfile | undefined>;
  createHirerProfile(profile: InsertHirerProfile): Promise<HirerProfile>;
  updateHirerProfile(id: string, updates: Partial<InsertHirerProfile>): Promise<HirerProfile | undefined>;
  getAllHirerProfiles(): Promise<HirerProfile[]>;
  
  // Job methods
  getJob(id: string): Promise<Job | undefined>;
  getAllJobs(): Promise<Job[]>;
  getJobsByHirer(hirerId: string): Promise<Job[]>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, updates: Partial<InsertJob>): Promise<Job | undefined>;
  closeJob(id: string): Promise<Job | undefined>;
  deleteJob(id: string): Promise<boolean>;
  
  // Application methods
  getApplication(id: string): Promise<Application | undefined>;
  getApplicationsByLabour(labourId: string): Promise<Application[]>;
  getApplicationsByJob(jobId: string): Promise<Application[]>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplicationStatus(id: string, status: string): Promise<Application | undefined>;
  getHiredWorkers(jobId: string): Promise<Application[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private labourProfiles: Map<string, LabourProfile>;
  private hirerProfiles: Map<string, HirerProfile>;
  private jobs: Map<string, Job>;
  private applications: Map<string, Application>;

  constructor() {
    this.users = new Map();
    this.labourProfiles = new Map();
    this.hirerProfiles = new Map();
    this.jobs = new Map();
    this.applications = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByPhone(phone: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.phone === phone,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  // Labour profile methods
  async getLabourProfile(id: string): Promise<LabourProfile | undefined> {
    return this.labourProfiles.get(id);
  }

  async getLabourProfileByUserId(userId: string): Promise<LabourProfile | undefined> {
    return Array.from(this.labourProfiles.values()).find(
      (profile) => profile.userId === userId,
    );
  }

  async createLabourProfile(insertProfile: InsertLabourProfile): Promise<LabourProfile> {
    const id = randomUUID();
    const profile: LabourProfile = { 
      ...insertProfile, 
      id,
      experience: insertProfile.experience ?? null,
      availability: insertProfile.availability ?? null,
      photoUrl: insertProfile.photoUrl ?? null,
    };
    this.labourProfiles.set(id, profile);
    return profile;
  }

  async updateLabourProfile(id: string, updates: Partial<InsertLabourProfile>): Promise<LabourProfile | undefined> {
    const profile = this.labourProfiles.get(id);
    if (!profile) return undefined;
    const updated = { ...profile, ...updates };
    this.labourProfiles.set(id, updated);
    return updated;
  }

  async getAllLabourProfiles(): Promise<LabourProfile[]> {
    return Array.from(this.labourProfiles.values());
  }

  // Hirer profile methods
  async getHirerProfile(id: string): Promise<HirerProfile | undefined> {
    return this.hirerProfiles.get(id);
  }

  async getHirerProfileByUserId(userId: string): Promise<HirerProfile | undefined> {
    return Array.from(this.hirerProfiles.values()).find(
      (profile) => profile.userId === userId,
    );
  }

  async createHirerProfile(insertProfile: InsertHirerProfile): Promise<HirerProfile> {
    const id = randomUUID();
    const profile: HirerProfile = { 
      ...insertProfile, 
      id,
      companyName: insertProfile.companyName ?? null,
      contactPerson: insertProfile.contactPerson ?? null,
      photoUrl: insertProfile.photoUrl ?? null,
    };
    this.hirerProfiles.set(id, profile);
    return profile;
  }

  async updateHirerProfile(id: string, updates: Partial<InsertHirerProfile>): Promise<HirerProfile | undefined> {
    const profile = this.hirerProfiles.get(id);
    if (!profile) return undefined;
    const updated = { ...profile, ...updates };
    this.hirerProfiles.set(id, updated);
    return updated;
  }

  async getAllHirerProfiles(): Promise<HirerProfile[]> {
    return Array.from(this.hirerProfiles.values());
  }

  // Job methods
  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async getAllJobs(): Promise<Job[]> {
    return Array.from(this.jobs.values());
  }

  async getJobsByHirer(hirerId: string): Promise<Job[]> {
    return Array.from(this.jobs.values()).filter(
      (job) => job.hirerId === hirerId,
    );
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const id = randomUUID();
    const job: Job = {
      ...insertJob,
      id,
      workersHired: 0,
      status: 'active',
      createdAt: new Date(),
      duration: insertJob.duration ?? null,
    };
    this.jobs.set(id, job);
    return job;
  }

  async updateJob(id: string, updates: Partial<InsertJob>): Promise<Job | undefined> {
    const job = this.jobs.get(id);
    if (!job) return undefined;
    const updated = { ...job, ...updates };
    this.jobs.set(id, updated);
    return updated;
  }

  async closeJob(id: string): Promise<Job | undefined> {
    const job = this.jobs.get(id);
    if (!job) return undefined;
    const updated = { ...job, status: 'closed' };
    this.jobs.set(id, updated);
    return updated;
  }

  async deleteJob(id: string): Promise<boolean> {
    return this.jobs.delete(id);
  }

  // Application methods
  async getApplication(id: string): Promise<Application | undefined> {
    return this.applications.get(id);
  }

  async getApplicationsByLabour(labourId: string): Promise<Application[]> {
    return Array.from(this.applications.values()).filter(
      (app) => app.labourId === labourId,
    );
  }

  async getApplicationsByJob(jobId: string): Promise<Application[]> {
    return Array.from(this.applications.values()).filter(
      (app) => app.jobId === jobId,
    );
  }

  async createApplication(insertApp: InsertApplication): Promise<Application> {
    const id = randomUUID();
    const application: Application = {
      ...insertApp,
      id,
      status: 'pending',
      appliedAt: new Date(),
    };
    this.applications.set(id, application);
    return application;
  }

  async updateApplicationStatus(id: string, status: string): Promise<Application | undefined> {
    const application = this.applications.get(id);
    if (!application) return undefined;
    const updated = { ...application, status };
    this.applications.set(id, updated);
    
    // If accepted, increment workersHired count for the job
    if (status === 'accepted') {
      const job = await this.getJob(application.jobId);
      if (job) {
        const updatedJob = { ...job, workersHired: job.workersHired + 1 };
        this.jobs.set(job.id, updatedJob);
        
        // Auto-close job if all workers hired
        if (updatedJob.workersHired >= updatedJob.workersNeeded) {
          await this.closeJob(job.id);
        }
      }
    }
    
    return updated;
  }

  async getHiredWorkers(jobId: string): Promise<Application[]> {
    return Array.from(this.applications.values()).filter(
      (app) => app.jobId === jobId && app.status === 'accepted',
    );
  }
}

export const storage = new MemStorage();
