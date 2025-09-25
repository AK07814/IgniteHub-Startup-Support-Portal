export type UserRole = 'startup' | 'investor';

export interface BaseUser {
  id: string;
  email: string;
  userType: UserRole;
}

export interface Startup {
  id: string;
  name: string;
  logoUrl: string;
  industry: string;
  fundingStage: 'Idea' | 'Prototype' | 'Seed' | 'Growth';
  location: string;
  description: string;
  website: string;
  userId: string;
  contactEmail: string;
}

export interface Investor {
  id: string;
  name: string;
  type: string;
  investmentFocus: string[];
  location: string;
  contactEmail: string;
  userId: string;
  avatarUrl?: string;
}

export interface Notification {
  id: string;
  userId: string; // The user who receives the notification (startup ID)
  type: 'INTEREST' | 'CONNECTION_REQUEST' | 'CONNECTION_ACCEPTED';
  fromUser: { 
    id: string;
    name: string;
    avatarUrl?: string;
  };
  createdAt: string;
  read: boolean;
}

export interface Connection {
  id:string;
  investorId: string;
  startupId: string;
  status: 'pending' | 'approved' | 'denied';
  initiatedBy: UserRole;
}
