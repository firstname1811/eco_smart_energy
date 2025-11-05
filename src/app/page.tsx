'use client';

import { useState } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { initialRoomsData, type Room } from '@/app/lib/data';
import { EnergyConsumptionChart } from '@/components/dashboard/energy-consumption-chart';
import { DeviceList } from '@/components/dashboard/device-list';
import { AiAssistant } from '@/components/ai/ai-assistant';
import { Bell, Fan } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const [rooms, setRooms] = useState<Room[]>(initialRoomsData);
  const { toast } = useToast();

  const handleDeviceToggle = (roomId: string, deviceId: string) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id === roomId) {
          return {
            ...room,
            devices: room.devices.map((device) => {
              if (device.id === deviceId) {
                const newStatus = device.status === 'On' ? 'Off' : 'On';
                toast({
                  title: `${device.name} turned ${newStatus}`,
                  description: `The fan in the ${room.name} has been updated.`,
                });
                return { ...device, status: newStatus };
              }
              return device;
            }),
          };
        }
        return room;
      })
    );
  };

  const totalConsumption = rooms
    .reduce(
      (total, room) =>
        total +
        room.devices.reduce(
          (roomTotal, device) =>
            device.status === 'On' ? roomTotal + device.energyConsumption : roomTotal,
          0
        ),
      0
    )
    .toFixed(2);

  const handleNotificationClick = () => {
    toast({
      title: 'No new notifications',
      description: 'You are all caught up!',
    });
  };
    
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Dashboard</h1>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Total Consumption:{' '}
              <span className="font-semibold text-primary">{totalConsumption} kWh</span>
            </p>
            <Button variant="outline" size="icon" onClick={handleNotificationClick}>
              <Bell className="h-4 w-4" />
              <span className="sr-only">Notifications</span>
            </Button>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Energy Consumption</CardTitle>
              <CardDescription>Last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <EnergyConsumptionChart />
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>AI Assistant</CardTitle>
              <CardDescription>Get insights and optimizations.</CardDescription>
            </CardHeader>
            <CardContent>
              <AiAssistant rooms={rooms} />
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Fans</CardTitle>
            <CardDescription>Control fans in all rooms.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            {rooms.filter(room => room.devices.some(d => d.icon === Fan)).map(room => (
              <div key={room.id}>
                <h3 className="mb-2 text-lg font-semibold">{room.name}</h3>
                <DeviceList room={room} onDeviceToggle={handleDeviceToggle} />
              </div>
            ))}
          </CardContent>
        </Card>

      </main>
    </div>
  );
}