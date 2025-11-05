// This is an action, needs 'use server'
'use server';

/**
 * @fileOverview Suggests immediate energy-saving actions based on real-time data.
 *
 * - suggestEnergySavingActions - A function that suggests immediate energy-saving actions.
 * - SuggestEnergySavingActionsInput - The input type for the suggestEnergySavingActions function.
 * - SuggestEnergySavingActionsOutput - The return type for the suggestEnergySavingActions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEnergySavingActionsInputSchema = z.object({
  realTimeEnergyData: z
    .string()
    .describe('A string containing real-time energy consumption data, including appliance power usage, room occupancy, and environmental conditions.'),
  userPreferences: z
    .string()
    .optional()
    .describe('An optional string containing user preferences related to energy saving, such as preferred comfort levels or specific appliance control behaviors.'),
});

export type SuggestEnergySavingActionsInput = z.infer<
  typeof SuggestEnergySavingActionsInputSchema
>;

const SuggestEnergySavingActionsOutputSchema = z.object({
  suggestedActions: z
    .string()
    .describe('A string containing suggested immediate actions to reduce energy waste, such as turning off specific appliances or adjusting the thermostat.'),
  estimatedSavings: z
    .string()
    .describe('A string containing an estimate of the potential energy savings from taking the suggested actions.'),
  rationale: z
    .string()
    .describe('A string explaining the rationale behind the suggested actions, including the factors considered and the expected benefits.'),
});

export type SuggestEnergySavingActionsOutput = z.infer<
  typeof SuggestEnergySavingActionsOutputSchema
>;

export async function suggestEnergySavingActions(
  input: SuggestEnergySavingActionsInput
): Promise<SuggestEnergySavingActionsOutput> {
  return suggestEnergySavingActionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEnergySavingActionsPrompt',
  input: {schema: SuggestEnergySavingActionsInputSchema},
  output: {schema: SuggestEnergySavingActionsOutputSchema},
  prompt: `You are an AI energy efficiency assistant. Analyze the real-time energy data and user preferences (if available) to suggest immediate actions to reduce energy waste.

Real-time Energy Data: {{{realTimeEnergyData}}}
User Preferences (if available): {{#if userPreferences}}{{{userPreferences}}}{{else}}No user preferences provided.{{/if}}

Provide suggested actions, an estimate of energy savings, and a rationale for your suggestions. Be specific about which appliances to turn off or settings to adjust.`, 
});

const suggestEnergySavingActionsFlow = ai.defineFlow(
  {
    name: 'suggestEnergySavingActionsFlow',
    inputSchema: SuggestEnergySavingActionsInputSchema,
    outputSchema: SuggestEnergySavingActionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
