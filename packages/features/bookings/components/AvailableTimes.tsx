import { Button } from "@calcom/ui";
import { Clock } from "lucide-react";
import { FC } from "react";

interface TimeSlot {
  time: string;
  available: boolean;
  onClick?: () => void;
}

interface AvailableTimesProps {
  timeSlots: TimeSlot[];
  selectedTime?: string;
  onTimeSelect?: (time: string) => void;
}

const AvailableTimes: FC<AvailableTimesProps> = ({ timeSlots, selectedTime, onTimeSelect }) => {
  const formatTimeForAria = (time: string) => {
    return `Book ${time}`;
  };

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {timeSlots.map((slot) => (
        <Button
          key={slot.time}
          variant={selectedTime === slot.time ? "default" : "outline"}
          size="sm"
          disabled={!slot.available}
          onClick={() => {
            if (slot.available) {
              onTimeSelect?.(slot.time);
              slot.onClick?.();
            }
          }}
          aria-label={formatTimeForAria(slot.time)}
          className="flex items-center justify-center gap-1 text-sm"
        >
          <Clock className="h-3 w-3" />
          {slot.time}
        </Button>
      ))}
    </div>
  );
};

export default AvailableTimes;