import type { Room } from '@/app/lib/data';
import { Users } from 'lucide-react';

type RoomOverviewProps = {
  room: Room;
};

export function RoomOverview({ room }: RoomOverviewProps) {
  const onDevices = room.devices.filter((d) => d.status === 'On').length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{room.name}</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{room.occupants}</span>
        </div>
      </div>
      <div className="mt-2 text-sm text-muted-foreground">
        {onDevices} / {room.devices.length} appliances on
      </div>
    </div>
  );
}
