import type { Startup, Investor, BaseUser, Notification, Connection } from './types';
import { PlaceHolderImages } from './placeholder-images';

// Helper to get image URL from placeholder data
const getImageUrl = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/200/200`;

export const mockStartups: (Startup & {id: string})[] = [
  {
    id: 'startup-1',
    name: 'InnovateAI',
    logoUrl: getImageUrl('logo-innovate-ai'),
    industry: 'Artificial Intelligence',
    fundingStage: 'Seed',
    location: 'San Francisco, CA',
    description: 'Pioneering AI solutions for everyday problems. We are building the next generation of intelligent systems to automate and enhance human capabilities.',
    website: 'https://innovateai.com',
    userId: 'user-2',
    contactEmail: 'contact@innovateai.com'
  },
  {
    id: 'startup-2',
    name: 'EcoWorks',
    logoUrl: getImageUrl('logo-ecoworks'),
    industry: 'Sustainability',
    fundingStage: 'Growth',
    location: 'Berlin, Germany',
    description: 'Creating a sustainable future through innovative recycling technologies and circular economy models. Our mission is to eliminate waste.',
    website: 'https://ecoworks.com',
    userId: 'user-3',
    contactEmail: 'hello@ecoworks.com'
  },
  {
    id: 'startup-3',
    name: 'Healthful',
    logoUrl: getImageUrl('logo-healthful'),
    industry: 'HealthTech',
    fundingStage: 'Prototype',
    location: 'Austin, TX',
    description: 'Personalized wellness and healthcare through data-driven insights. Our platform connects users with preventative care and fitness coaching.',
    website: 'https://healthful.io',
    userId: 'user-4',
    contactEmail: 'support@healthful.io'
  },
  {
    id: 'startup-4',
    name: 'FinTech Future',
    logoUrl: getImageUrl('logo-fintech-future'),
    industry: 'FinTech',
    fundingStage: 'Seed',
    location: 'London, UK',
    description: 'Democratizing finance with blockchain technology. We offer secure, decentralized banking and investment solutions for everyone.',
    website: 'https://fintechfuture.com',
    userId: 'user-5',
    contactEmail: 'info@fintechfuture.com'
  },
  {
    id: 'startup-5',
    name: 'QuantumLeap',
    logoUrl: getImageUrl('logo-quantum-leap'),
    industry: 'Deep Tech',
    fundingStage: 'Idea',
    location: 'Boston, MA',
    description: 'Harnessing the power of quantum computing to solve complex problems in medicine and material science. We are on the verge of a breakthrough.',
    website: 'https://quantumleap.tech',
    userId: 'user-6',
    contactEmail: 'inquire@quantumleap.tech'
  },
];

export const mockInvestors: (Investor & {id: string})[] = [
  {
    id: 'investor-1',
    name: 'Aria Montgomery',
    avatarUrl: getImageUrl('avatar-investor-1'),
    type: 'Angel',
    investmentFocus: ['Artificial Intelligence', 'Deep Tech'],
    location: 'Palo Alto, CA',
    userId: 'user-1',
    contactEmail: 'aria.m@venture.com'
  },
  {
    id: 'investor-2',
    name: 'Ken Adams',
    avatarUrl: getImageUrl('avatar-investor-2'),
    type: 'VC',
    investmentFocus: ['HealthTech', 'Sustainability'],
    location: 'New York, NY',
    userId: 'user-7',
    contactEmail: 'ken.adams@capital.com'
  },
];

export const mockUsers: BaseUser[] = [
  { id: 'user-1', email: 'aria.m@venture.com', userType: 'investor' },
  { id: 'user-2', email: 'alex.c@innovate.com', userType: 'startup' },
];

export const mockNotifications: (Notification & { id: string })[] = [
    { 
        id: 'notif-1', 
        userId: 'startup-1', 
        type: 'INTEREST', 
        fromUser: { id: 'investor-1', name: mockInvestors[0].name, avatarUrl: mockInvestors[0].avatarUrl },
        createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 minutes ago
        read: false 
    },
    { 
        id: 'notif-2', 
        userId: 'startup-1', 
        type: 'CONNECTION_REQUEST', 
        fromUser: { id: 'investor-2', name: mockInvestors[1].name, avatarUrl: mockInvestors[1].avatarUrl },
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        read: false
    },
     { 
        id: 'notif-3', 
        userId: 'startup-2', 
        type: 'INTEREST', 
        fromUser: { id: 'investor-1', name: mockInvestors[0].name, avatarUrl: mockInvestors[0].avatarUrl },
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
        read: true
    },
];

export const mockConnections: (Connection & { id: string })[] = [
    {
        id: 'conn-1',
        investorId: 'investor-1',
        startupId: 'startup-2',
        status: 'approved',
        initiatedBy: 'investor'
    },
    {
        id: 'conn-2',
        investorId: 'investor-2',
        startupId: 'startup-1',
        status: 'pending',
        initiatedBy: 'investor'
    },
    {
        id: 'conn-3',
        investorId: 'investor-1',
        startupId: 'startup-3',
        status: 'denied',
        initiatedBy: 'startup'
    }
];
