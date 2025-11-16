import type { User, InsertUser, Job, InsertJob, Application } from '@shared/schema';

// Type definitions for API responses
export interface AuthResponse {
  user: User & { profileId?: string };
  token: string;
}

export interface EnrichedApplication extends Application {
  job?: Job;
  labourProfile?: any;
  user?: User;
}

// Auth storage
const TOKEN_KEY = 'kc_auth_token';
const USER_KEY = 'kc_user';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getStoredUser(): (User & { profileId?: string }) | null {
  const userStr = localStorage.getItem(USER_KEY);
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function setStoredUser(user: User & { profileId?: string }): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

// Helper to make API requests
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers as Record<string, string>,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const response = await fetch(url, {
    ...options,
    headers,
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(error.error || 'Request failed');
  }
  
  return response.json();
}

// Auth
export async function register(data: InsertUser): Promise<AuthResponse> {
  const response = await request<AuthResponse>('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  setToken(response.token);
  setStoredUser(response.user);
  return response;
}

export async function login(phone: string, password: string): Promise<AuthResponse> {
  const response = await request<AuthResponse>('/api/users/login', {
    method: 'POST',
    body: JSON.stringify({ phone, password }),
  });
  
  setToken(response.token);
  setStoredUser(response.user);
  return response;
}

// Jobs
export async function getAllJobs(): Promise<Job[]> {
  return request<Job[]>('/api/jobs');
}

export async function getJob(jobId: string): Promise<Job> {
  return request<Job>(`/api/jobs/${jobId}`);
}

export async function createJob(data: InsertJob): Promise<Job> {
  return request<Job>('/api/jobs/create', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getJobsByHirer(hirerId: string): Promise<Job[]> {
  return request<Job[]>(`/api/jobs/hirer/${hirerId}`);
}

export async function closeJob(jobId: string): Promise<Job> {
  return request<Job>(`/api/jobs/close/${jobId}`, {
    method: 'PATCH',
  });
}

export async function deleteJob(jobId: string): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(`/api/jobs/delete/${jobId}`, {
    method: 'DELETE',
  });
}

// Applications
export async function applyToJob(jobId: string): Promise<Application> {
  return request<Application>('/api/jobs/apply', {
    method: 'POST',
    body: JSON.stringify({ jobId }),
  });
}

export async function getLabourApplications(labourId: string): Promise<EnrichedApplication[]> {
  return request<EnrichedApplication[]>(`/api/jobs/applications/labour/${labourId}`);
}

export async function getJobApplications(jobId: string): Promise<EnrichedApplication[]> {
  return request<EnrichedApplication[]>(`/api/jobs/applications/hirer/${jobId}`);
}

export async function updateApplicationStatus(
  applicationId: string, 
  status: string
): Promise<Application> {
  return request<Application>(`/api/jobs/application/status/${applicationId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

// Profiles
export async function createLabourProfile(data: {
  skills: string[];
  location: string;
  experience?: string;
  availability?: string;
}): Promise<any> {
  return request('/api/labour', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateLabourProfile(labourId: string, data: any): Promise<any> {
  return request(`/api/labour/${labourId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function createHirerProfile(data: {
  location: string;
  companyName?: string;
  contactPerson?: string;
}): Promise<any> {
  return request('/api/hirer/profile', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateHirerProfile(hirerId: string, data: any): Promise<any> {
  return request(`/api/hirer/profile/${hirerId}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}
