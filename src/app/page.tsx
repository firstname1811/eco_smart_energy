'use client';

import { useState } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { initialRoomsData, type Room } from '@/app/lib/data';
import { EnergyConsumptionChart } from '@/components/dashboard/energy-consumption-chart';
import { DeviceList } from '@/components/dashboard/device-list';
import { RoomOverview } from '@/components/dashboard/room-overview';
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { AlertCircle, Bell, Bot } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const [rooms, setRooms] = useState<Room[]>(initialRoomsData);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(initialRoomsData[0].id);

  const selectedRoom = rooms.find((room) => room.id === selectedRoomId);
  const wastedEnergyAlerts = rooms.filter(
    (room) => room.occupants === 0 && room.devices.some((d) => d.status === 'On')
  );

  const handleDeviceToggle = (roomId: string, deviceId: string) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id === roomId) {
          return {
            ...room,
            devices: room.devices.map((device) => {
              if (device.id === deviceId) {
                const newStatus = device.status === 'On' ? 'Off' : 'On';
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
            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
              <span className="sr-only">Notifications</span>
            </Button>
          </div>
        </header>

        {wastedEnergyAlerts.length > 0 && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Energy Wastage Alert!</AlertTitle>
            <AlertDescription>
              Appliances are running in {wastedEnergyAlerts.map((r) => r.name).join(', ')}, which are
              unoccupied. Consider turning them off.
            </AlertDescription>
          </Alert>
        )}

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
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-6 w-6 text-accent" />
                AI Assistant
              </CardTitle>
              <CardDescription>Get insights and optimizations.</CardDescription>
            </CardHeader>
            <CardContent>
              <AiAssistant rooms={rooms} />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Rooms</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoomId(room.id)}
                  className={cn(
                    'w-full rounded-lg border p-4 text-left transition-all duration-200',
                    selectedRoomId === room.id
                      ? 'border-primary bg-primary/5 ring-2 ring-primary ring-offset-2 ring-offset-background'
                      : 'bg-card hover:bg-muted/50'
                  )}
                >
                  <RoomOverview room={room} />
                </button>
              ))}
            </CardContent>
          </Card>

          {selectedRoom && (
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>{selectedRoom.name} Devices</CardTitle>
                <CardDescription>Control appliances in this room.</CardDescription>
              </CardHeader>
              <CardContent>
                <DeviceList room={selectedRoom} onDeviceToggle={handleDeviceToggle} />
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
