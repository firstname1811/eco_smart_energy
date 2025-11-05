import {
  Wind,
  Users,
  AreaChart,
  Bot,
  Settings,
  BookOpen,
  Camera,
  Fan,
} from 'lucide-react';
import type { ComponentType } from 'react';

export const availableIcons = {
  Fan,
};

export type Device = {
  id: string;
  name: string;
  icon: ComponentType<{ className?: string }>;
  status: 'On' | 'Off';
  energyConsumption: number;
};

export type Room = {
  id: string;
  name: string;
  occupants: number;
  devices: Device[];
};

export const initialRoomsData: Room[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    occupants: 0,
    devices: [
      { id: 'lr-fan', name: 'Ceiling Fan', icon: Fan, status: 'Off', energyConsumption: 0.08 },
    ],
  },
];

export const energyConsumptionHistory = [
  { day: 'Mon', usage: 12.5 },
  { day: 'Tue', usage: 14.2 },
  { day: 'Wed', usage: 11.8 },
  { day: 'Thu', usage: 15.1 },
  { day: 'Fri', usage: 16.5 },
  { day: 'Sat', usage: 18.9 },
  { day: 'Sun', usage: 17.3 },
];

export const navigationItems = [
  { href: '/', icon: AreaChart, label: 'Dashboard' },
  { href: '/smart-fan', icon: Camera, label: 'Smart Fan' },
  { href: '/occupancy', icon: Users, label: 'Occupancy' },
  { href: '/reports', icon: BookOpen, label: 'Reports' },
  { href: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];
