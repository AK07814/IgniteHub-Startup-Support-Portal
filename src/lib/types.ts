export type UserRole = 'startup' | 'investor';

export interface BaseUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
}

export interface Startup {
  id: string;
  name: string;
  logoUrl: string;
  industry: string;
  stage: 'Idea' | 'Prototype' | 'Seed' | 'Growth';
  location: string;
  shortDescription: string;
  fullDescription: string;
  website: string;
  teamSize: number;
  fundingSought: number;
}

export interface Investor {
  id: string;
  name: string;
  firmName?: string;
  avatarUrl: string;
  investmentInterests: string[];
  profileSummary: string;
}

export interface Notification {
  id: string;
  userId: string; // The user who receives the notification (startup ID)
  type: 'INTEREST' | 'CONNECTION_REQUEST' | 'CONNECTION_ACCEPTED';
  fromUser: Pick<BaseUser, 'id' | 'name' | 'avatarUrl' | 'role'>;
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
