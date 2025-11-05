'use client';

import { useState } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { initialRoomsData, type Room } from '@/app/lib/data';
import { AiAssistant } from '@/components/ai/ai-assistant';
import { Bot } from 'lucide-react';

export default function AiAssistantPage() {
  const [rooms] = useState<Room[]>(initialRoomsData);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <header className="flex items-center gap-2">
            <Bot className="h-8 w-8 text-accent" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">AI Assistant</h1>
              <p className="text-muted-foreground">
                Get personalized insights and energy-saving recommendations.
              </p>
            </div>
        </header>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Energy Optimization</CardTitle>
            <CardDescription>Select a category and generate insights from your energy data.</CardDescription>
          </CardHeader>
          <CardContent>
            <AiAssistant rooms={rooms} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
