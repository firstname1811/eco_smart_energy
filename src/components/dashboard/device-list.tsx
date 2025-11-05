import type { Room } from '@/app/lib/data';
import { Switch } from '@/components/ui/switch';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Fan, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type DeviceListProps = {
  room: Room;
  onDeviceToggle: (roomId: string, deviceId: string) => void;
  onDeleteDevice: (roomId: string, deviceId: string) => void;
};

export function DeviceList({ room, onDeviceToggle, onDeleteDevice }: DeviceListProps) {
  if (room.devices.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 bg-muted/50 h-48">
        <p className="text-muted-foreground">No appliances in this room.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {room.devices.map((device) => (
        <Card
          key={device.id}
          className={cn(
            'flex items-center justify-between p-4 transition-all duration-300',
            device.status === 'On'
              ? 'bg-card border-primary/50 shadow-md shadow-primary/20'
              : 'bg-muted/40 border-transparent'
          )}
        >
          <div className="flex items-center gap-4">
            <div
              className={cn(
                'rounded-full p-3 transition-colors',
                device.status === 'On' ? 'bg-primary/10' : 'bg-muted'
              )}
            >
              <device.icon
                className={cn(
                  'h-6 w-6',
                  device.status === 'On' ? 'text-primary' : 'text-muted-foreground',
                  device.icon === Fan && device.status === 'On' && 'animate-spin-slow'
                )}
              />
            </div>
            <div>
              <p className="font-medium">{device.name}</p>
              <p className="text-xs text-muted-foreground">{device.energyConsumption} kWh</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              checked={device.status === 'On'}
              onCheckedChange={() => onDeviceToggle(room.id, device.id)}
              aria-label={`Toggle ${device.name}`}
            />
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the <strong>{device.name}</strong> from <strong>{room.name}</strong>.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDeleteDevice(room.id, device.id)}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </Card>
      ))}
    </div>
  );
}
