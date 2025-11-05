'use client';

import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import type { Room } from '@/app/lib/data';
import { summarizeEnergyConsumption } from '@/ai/flows/summarize-energy-consumption';
import { generatePersonalizedEnergySavingTips } from '@/ai/flows/personalized-energy-saving-tips';
import { suggestOptimalSettings } from '@/ai/flows/suggest-optimal-settings';
import { learnUserPreferences } from '@/ai/flows/learn-user-preferences';
import { useToast } from '@/hooks/use-toast';
import { energyConsumptionHistory } from '@/app/lib/data';

type AiAssistantProps = {
  rooms: Room[];
};

export function AiAssistant({ rooms }: AiAssistantProps) {
  const [activeTab, setActiveTab] = useState('summary');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const getEnergyDataJSON = () => {
    const energyData = rooms.map((room) => ({
      room: room.name,
      occupants: room.occupants,
      devices: room.devices.map((d) => ({
        name: d.name,
        status: d.status,
        consumption: d.energyConsumption,
      })),
    }));
    return JSON.stringify(energyData, null, 2);
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      let aiResult;
      const energyConsumptionData = getEnergyDataJSON();

      if (activeTab === 'summary') {
        aiResult = await summarizeEnergyConsumption({ energyConsumptionData });
      } else if (activeTab === 'tips') {
        const applianceUsagePatterns = JSON.stringify({
          note: 'User tends to leave office devices on when the room is empty.',
        });
        aiResult = await generatePersonalizedEnergySavingTips({
          energyConsumptionData,
          applianceUsagePatterns,
        });
      } else if (activeTab === 'settings') {
        const applianceSettings = getEnergyDataJSON();
        const userPreferences = JSON.stringify({ preferredTemp: '22C', officeHours: '9am-5pm' });
        aiResult = await suggestOptimalSettings({
          energyUsageData: energyConsumptionData,
          applianceSettings,
          userPreferences,
        });
      } else if (activeTab === 'learn') {
        const historicalEnergyData = JSON.stringify(energyConsumptionHistory);
        const currentApplianceSettings = getEnergyDataJSON();
        aiResult = await learnUserPreferences({
          historicalEnergyData,
          currentApplianceSettings,
        });
      }
      setResult(aiResult);
    } catch (error) {
      console.error('AI Assistant Error:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with the AI request.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getTabTitle = () => {
    switch (activeTab) {
      case 'summary':
        return 'Weekly Summary';
      case 'tips':
        return 'Saving Tips';
      case 'settings':
        return 'Optimal Settings';
      case 'learn':
        return 'Learned Preferences';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-4">
      <Tabs defaultValue="summary" onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="tips">Tips</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="learn">Learn</TabsTrigger>
        </TabsList>
      </Tabs>

      <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        Generate {getTabTitle()}
      </Button>

      <div className="min-h-[12rem] flex items-center justify-center rounded-lg bg-muted/30">
        {isLoading ? (
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        ) : result ? (
          <Card className="h-full w-full max-h-64 overflow-y-auto bg-transparent shadow-none border-none">
            <CardContent className="p-4 text-sm">
              {activeTab === 'summary' && <p>{result.summary}</p>}
              {activeTab === 'tips' && (
                <ul className="list-disc space-y-2 pl-5">
                  {result.tips.map((tip: string, i: number) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              )}
              {activeTab === 'settings' && (
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground">Suggested Settings</h4>
                    <p className="text-muted-foreground">{result.suggestedSettings}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Est. Savings</h4>
                    <p className="text-muted-foreground">{result.energySavingEstimate}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Rationale</h4>
                    <p className="text-muted-foreground">{result.rationale}</p>
                  </div>
                </div>
              )}
              {activeTab === 'learn' && (
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground">Learned Preferences</h4>
                    <p className="text-muted-foreground">{result.learnedPreferences}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Energy Saving Schedule</h4>
                    <p className="text-muted-foreground">{result.energySavingSchedule}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Rationale</h4>
                    <p className="text-muted-foreground">{result.rationale}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="text-center text-muted-foreground p-4">
            <Sparkles className="mx-auto h-8 w-8" />
            <p className="mt-2">Select a category and generate insights from your energy data.</p>
          </div>
        )}
      </div>
    </div>
  );
}
