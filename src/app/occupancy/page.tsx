'use client';

import { useState, useEffect } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { initialRoomsData, type Room } from '@/app/lib/data';
import { Users } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'eco-caretaker-rooms';

export default function OccupancyPage() {
    const [rooms, setRooms] = useState<Room[]>(initialRoomsData);

  useEffect(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setRooms(parsedData);
      } catch (e) {
        console.error("Failed to parse rooms data from localStorage", e);
      }
    }

    const handleStorageChange = () => {
      const updatedSavedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (updatedSavedData) {
        try {
            const parsedData = JSON.parse(updatedSavedData);
            setRooms(parsedData);
        } catch (e) {
            console.error("Failed to parse rooms data from localStorage on storage event", e);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const totalOccupancy = rooms.reduce((total, room) => total + room.occupants, 0);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <header>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Occupancy</h1>
          <p className="text-muted-foreground">
            Real-time view of room occupancy.
          </p>
        </header>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Room Occupancy</CardTitle>
              <CardDescription>
                Live count of people in each room.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-primary">
              <Users className="h-6 w-6" />
              <span>Total: {totalOccupancy}</span>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Room</TableHead>
                  <TableHead className="text-right">Occupants</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rooms.map((room) => (
                  <TableRow key={room.id}>
                    <TableCell className="font-medium">{room.name}</TableCell>
                    <TableCell className="text-right font-semibold">{room.occupants}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
