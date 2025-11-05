'use client';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { EnergyConsumptionChart } from '@/components/dashboard/energy-consumption-chart';

export default function ReportsPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <header>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Reports</h1>
          <p className="text-muted-foreground">
            Detailed reports on your energy consumption.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Energy Consumption</CardTitle>
            <CardDescription>
              A summary of your energy usage over the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EnergyConsumptionChart />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
