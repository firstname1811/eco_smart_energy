import {
  Lightbulb,
  Wind,
  Tv,
  Refrigerator,
  Users,
  AreaChart,
  Bot,
  Settings,
  BookOpen,
  Camera,
} from 'lucide-react';
import type { ComponentType } from 'react';

export type Device = {
  id: string;
  name: string;
  icon: ComponentType<{ className?: string }>;
  status: 'On' | 'Off';
  energyConsumption: number; // in kWh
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
    occupants: 2,
    devices: [
      { id: 'lr-light', name: 'Main Light', icon: Lightbulb, status: 'On', energyConsumption: 0.1 },
      { id: 'lr-tv', name: 'Television', icon: Tv, status: 'On', energyConsumption: 0.25 },
      { id: 'lr-fan', name: 'Ceiling Fan', icon: Wind, status: 'Off', energyConsumption: 0.08 },
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    occupants: 1,
    devices: [
      { id: 'k-light', name: 'Kitchen Light', icon: Lightbulb, status: 'On', energyConsumption: 0.08 },
      { id: 'k-fridge', name: 'Refrigerator', icon: Refrigerator, status: 'On', energyConsumption: 1.2 },
    ],
  },
  {
    id: 'office',
    name: 'Office',
    occupants: 0,
    devices: [
      { id: 'o-light', name: 'Desk Lamp', icon: Lightbulb, status: 'On', energyConsumption: 0.05 },
      { id: 'o-fan', name: 'Fan', icon: Wind, status: 'On', energyConsumption: 0.07 },
    ],
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    occupants: 1,
    devices: [
      { id: 'b-light', name: 'Bedroom Light', icon: Lightbulb, status: 'Off', energyConsumption: 0.06 },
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
  { href: '#', icon: Users, label: 'Occupancy' },
  { href: '#', icon: BookOpen, label: 'Reports' },
  { href: '#', icon: Bot, label: 'AI Assistant' },
  { href: '#', icon: Settings, label: 'Settings' },
];
