import type { Startup, Investor, BaseUser, Notification, Connection } from './types';

export const mockStartups: Startup[] = [
  {
    id: 'startup-1',
    name: 'InnovateAI',
    logoUrl: 'https://picsum.photos/seed/101/200/200',
    industry: 'Artificial Intelligence',
    stage: 'Seed',
    location: 'San Francisco, CA',
    shortDescription: 'AI-driven market analysis platform.',
    fullDescription: 'InnovateAI provides a cutting-edge platform that leverages machine learning to deliver real-time market insights and competitive analysis for enterprise clients. Our predictive models help businesses make smarter decisions, faster.',
    website: 'https://innovateai.com',
    teamSize: 10,
    fundingSought: 500000,
  },
  {
    id: 'startup-2',
    name: 'EcoWorks',
    logoUrl: 'https://picsum.photos/seed/102/200/200',
    industry: 'Sustainability',
    stage: 'Prototype',
    location: 'Austin, TX',
    shortDescription: 'Sustainable packaging solutions.',
    fullDescription: 'EcoWorks is on a mission to eliminate single-use plastics. We develop and manufacture 100% compostable packaging materials from agricultural waste, offering a viable and eco-friendly alternative for CPG companies.',
    website: 'https://ecoworks.com',
    teamSize: 5,
    fundingSought: 250000,
  },
  {
    id: 'startup-3',
    name: 'Healthful',
    logoUrl: 'https://picsum.photos/seed/103/200/200',
    industry: 'HealthTech',
    stage: 'Growth',
    location: 'Boston, MA',
    shortDescription: 'Personalized nutrition and wellness app.',
    fullDescription: 'Healthful is a mobile app that uses AI to create personalized meal plans and fitness routines based on users\' genetic data, lifestyle, and health goals. We have over 100,000 active users and are looking to expand our services.',
    website: 'https://healthful.app',
    teamSize: 25,
    fundingSought: 2000000,
  },
  {
    id: 'startup-4',
    name: 'Fintech Future',
    logoUrl: 'https://picsum.photos/seed/104/200/200',
    industry: 'FinTech',
    stage: 'Seed',
    location: 'New York, NY',
    shortDescription: 'Decentralized lending platform.',
    fullDescription: 'Fintech Future is building a DeFi protocol that enables peer-to-peer lending without intermediaries. Our platform offers higher yields for lenders and lower rates for borrowers, secured by smart contracts on the Ethereum blockchain.',
    website: 'https://fintech-future.io',
    teamSize: 8,
    fundingSought: 750000,
  },
  {
    id: 'startup-5',
    name: 'QuantumLeap',
    logoUrl: 'https://picsum.photos/seed/105/200/200',
    industry: 'Deep Tech',
    stage: 'Idea',
    location: 'Palo Alto, CA',
    shortDescription: 'Developing quantum computing algorithms.',
    fullDescription: 'QuantumLeap is a research-focused startup at the forefront of the quantum revolution. We are developing novel algorithms to solve complex optimization problems in logistics, finance, and drug discovery, which are intractable for classical computers.',
    website: 'https://quantumleap.dev',
    teamSize: 4,
    fundingSought: 1000000,
  },
];

export const mockInvestors: Investor[] = [
  {
    id: 'investor-1',
    name: 'Aria Montgomery',
    firmName: 'Velocity Ventures',
    avatarUrl: 'https://picsum.photos/seed/201/200/200',
    investmentInterests: ['Artificial Intelligence', 'SaaS', 'FinTech'],
    profileSummary: 'Early-stage investor focused on disruptive technologies. Looking for strong teams with a clear vision and a large addressable market. Particularly interested in B2B SaaS and AI applications.'
  },
  {
    id: 'investor-2',
    name: 'Leo Fitz',
    firmName: 'Horizon Capital',
    avatarUrl: 'https://picsum.photos/seed/202/200/200',
    investmentInterests: ['HealthTech', 'Sustainability', 'Deep Tech'],
    profileSummary: 'Partner at Horizon Capital, investing in companies that make a positive impact on the world. My focus is on seed and Series A rounds in HealthTech and Green Tech.'
  },
];

export const mockUsers: BaseUser[] = [
  {
    id: 'investor-1',
    name: 'Aria Montgomery',
    email: 'aria@velocity.vc',
    role: 'investor',
    avatarUrl: 'https://picsum.photos/seed/201/200/200',
  },
  {
    id: 'investor-2',
    name: 'Leo Fitz',
    email: 'leo@horizon.cap',
    role: 'investor',
    avatarUrl: 'https://picsum.photos/seed/202/200/200',
  },
  {
    id: 'startup-1-user',
    name: 'Alex Chen',
    email: 'alex@innovateai.com',
    role: 'startup',
    avatarUrl: 'https://picsum.photos/seed/301/200/200',
  },
];

export const mockNotifications: Notification[] = [
    {
        id: 'notif-1',
        userId: 'startup-1',
        type: 'INTEREST',
        fromUser: {
            id: 'investor-1',
            name: 'Aria Montgomery',
            avatarUrl: 'https://picsum.photos/seed/201/200/200',
            role: 'investor',
        },
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        read: false,
    },
    {
        id: 'notif-2',
        userId: 'startup-1',
        type: 'CONNECTION_REQUEST',
        fromUser: {
            id: 'investor-2',
            name: 'Leo Fitz',
            avatarUrl: 'https://picsum.photos/seed/202/200/200',
            role: 'investor',
        },
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        read: false,
    },
    {
        id: 'notif-3',
        userId: 'investor-1',
        type: 'CONNECTION_ACCEPTED',
        fromUser: {
            id: 'startup-2',
            name: 'EcoWorks',
            avatarUrl: 'https://picsum.photos/seed/102/200/200',
            role: 'startup',
        },
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        read: true,
    }
]

export const mockConnections: Connection[] = [
    {
        id: 'conn-1',
        investorId: 'investor-2',
        startupId: 'startup-1',
        status: 'pending',
        initiatedBy: 'investor',
    },
    {
        id: 'conn-2',
        investorId: 'investor-1',
        startupId: 'startup-2',
        status: 'approved',
        initiatedBy: 'investor',
    },
    {
        id: 'conn-3',
        investorId: 'investor-1',
        startupId: 'startup-3',
        status: 'denied',
        initiatedBy: 'investor',
    }
]
