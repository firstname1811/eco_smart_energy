// This is an action, needs 'use server'
'use server';

/**
 * @fileOverview Learns user preferences for energy usage over time.
 *
 * - learnUserPreferences - A function that learns user preferences.
 * - LearnUserPreferencesInput - The input type for the learnUserPreferences function.
 * - LearnUserPreferencesOutput - The return type for the learnUserPreferences function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LearnUserPreferencesInputSchema = z.object({
  historicalEnergyData: z.string().describe('Historical energy consumption data, including appliance usage, time of day, and occupancy information as a JSON string.'),
  currentApplianceSettings: z.string().describe('Current appliance settings as a JSON string.'),
  feedback: z.string().optional().describe('Optional user feedback on previous automated adjustments.'),
});

export type LearnUserPreferencesInput = z.infer<typeof LearnUserPreferencesInputSchema>;

const LearnUserPreferencesOutputSchema = z.object({
  learnedPreferences: z.string().describe('A JSON string containing the learned user preferences for energy usage.'),
  energySavingSchedule: z.string().describe('A JSON string containing a personalized energy-saving schedule.'),
  rationale: z.string().describe('Explanation of how the preferences were learned and the schedule was created.'),
});

export type LearnUserPreferencesOutput = z.infer<typeof LearnUserPreferencesOutputSchema>;

export async function learnUserPreferences(input: LearnUserPreferencesInput): Promise<LearnUserPreferencesOutput> {
  return learnUserPreferencesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'learnUserPreferencesPrompt',
  input: { schema: LearnUserPreferencesInputSchema },
  output: { schema: LearnUserPreferencesOutputSchema },
  prompt: `You are an AI energy preference learning system. Analyze the user's historical energy data, current appliance settings, and feedback to learn their energy usage preferences and create a personalized energy-saving schedule.

Historical Energy Data: {{{historicalEnergyData}}}
Current Appliance Settings: {{{currentApplianceSettings}}}
User Feedback (if available): {{#if feedback}}{{{feedback}}}{{else}}No user feedback provided.{{/if}}

Based on this information, determine the user's preferred energy usage patterns and create a schedule to minimize energy consumption while maintaining comfort. Explain how these preferences were learned.`, 
});

const learnUserPreferencesFlow = ai.defineFlow(
  {
    name: 'learnUserPreferencesFlow',
    inputSchema: LearnUserPreferencesInputSchema,
    outputSchema: LearnUserPreferencesOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
    return output!;
    } catch (error) {
      console.error('Error in learnUserPreferencesFlow:', error);
      throw error;
    }
  }
);
