'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { energyConsumptionHistory } from '@/app/lib/data';

const chartConfig = {
  usage: {
    label: 'Usage (kWh)',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function EnergyConsumptionChart() {
  return (
    <div className="h-64 w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={energyConsumptionHistory}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="day"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis tickLine={false} axisLine={false} unit="kWh" />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
          <Bar dataKey="usage" fill="var(--color-usage)" radius={8} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
