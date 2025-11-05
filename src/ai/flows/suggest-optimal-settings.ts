// This is an action, needs 'use server'
'use server';

/**
 * @fileOverview Suggests optimal energy settings based on usage patterns.
 *
 * - suggestOptimalSettings - A function that suggests optimal settings.
 * - SuggestOptimalSettingsInput - The input type for the suggestOptimalSettings function.
 * - SuggestOptimalSettingsOutput - The return type for the suggestOptimalSettings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalSettingsInputSchema = z.object({
  energyUsageData: z
    .string()
    .describe('A string containing historical energy usage data for the user, including appliance usage times, durations, and energy consumption levels.'),
  applianceSettings: z
    .string()
    .describe('A string containing current appliance settings, including on/off status, temperature settings, and other relevant configurations.'),
  userPreferences: z
    .string()
    .describe('A string containing user preferences related to energy usage and comfort, such as preferred temperature ranges and appliance usage habits.'),
});

export type SuggestOptimalSettingsInput = z.infer<
  typeof SuggestOptimalSettingsInputSchema
>;

const SuggestOptimalSettingsOutputSchema = z.object({
  suggestedSettings: z
    .string()
    .describe('A string containing suggested adjustments to appliance settings, optimized for energy efficiency while maintaining user comfort.'),
  energySavingEstimate: z
    .string()
    .describe('A string containing an estimate of the energy savings that could be achieved by implementing the suggested settings.'),
  rationale: z
    .string()
    .describe('A string explaining the rationale behind the suggested settings, including the factors considered and the expected benefits.'),
});

export type SuggestOptimalSettingsOutput = z.infer<
  typeof SuggestOptimalSettingsOutputSchema
>;

export async function suggestOptimalSettings(
  input: SuggestOptimalSettingsInput
): Promise<SuggestOptimalSettingsOutput> {
  return suggestOptimalSettingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalSettingsPrompt',
  input: {schema: SuggestOptimalSettingsInputSchema},
  output: {schema: SuggestOptimalSettingsOutputSchema},
  prompt: `You are an AI energy efficiency expert. Analyze the user's energy usage patterns, current appliance settings, and preferences to suggest optimal settings for energy savings while maintaining comfort.

Energy Usage Data: {{{energyUsageData}}}
Appliance Settings: {{{applianceSettings}}}
User Preferences: {{{userPreferences}}}

Provide suggested settings, an estimate of energy savings, and a rationale for your suggestions.`,
});

const suggestOptimalSettingsFlow = ai.defineFlow(
  {
    name: 'suggestOptimalSettingsFlow',
    inputSchema: SuggestOptimalSettingsInputSchema,
    outputSchema: SuggestOptimalSettingsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
