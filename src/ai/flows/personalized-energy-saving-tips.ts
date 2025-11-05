// src/ai/flows/personalized-energy-saving-tips.ts
'use server';
/**
 * @fileOverview Personalized energy saving tips AI agent.
 *
 * - generatePersonalizedEnergySavingTips - A function that generates personalized energy saving tips based on user data.
 * - PersonalizedEnergySavingTipsInput - The input type for the generatePersonalizedEnergySavingTips function.
 * - PersonalizedEnergySavingTipsOutput - The return type for the generatePersonalizedEnergySavingTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedEnergySavingTipsInputSchema = z.object({
  energyConsumptionData: z.string().describe('The user energy consumption data, as a JSON string.'),
  applianceUsagePatterns: z.string().describe('The user appliance usage patterns, as a JSON string.'),
});
export type PersonalizedEnergySavingTipsInput = z.infer<typeof PersonalizedEnergySavingTipsInputSchema>;

const PersonalizedEnergySavingTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('An array of personalized energy saving tips.'),
});
export type PersonalizedEnergySavingTipsOutput = z.infer<typeof PersonalizedEnergySavingTipsOutputSchema>;

export async function generatePersonalizedEnergySavingTips(input: PersonalizedEnergySavingTipsInput): Promise<PersonalizedEnergySavingTipsOutput> {
  return personalizedEnergySavingTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedEnergySavingTipsPrompt',
  input: {schema: PersonalizedEnergySavingTipsInputSchema},
  output: {schema: PersonalizedEnergySavingTipsOutputSchema},
  prompt: `You are an expert energy efficiency consultant. Based on the user's energy consumption data and appliance usage patterns, provide personalized energy saving tips.

Energy Consumption Data: {{{energyConsumptionData}}}
Appliance Usage Patterns: {{{applianceUsagePatterns}}}

Here are some personalized energy saving tips for the user:
`,
});

const personalizedEnergySavingTipsFlow = ai.defineFlow(
  {
    name: 'personalizedEnergySavingTipsFlow',
    inputSchema: PersonalizedEnergySavingTipsInputSchema,
    outputSchema: PersonalizedEnergySavingTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
