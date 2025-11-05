'use server';

/**
 * @fileOverview Provides a weekly summary of energy consumption patterns, highlighting areas for improvement.
 *
 * - summarizeEnergyConsumption - A function that generates the energy consumption summary.
 * - SummarizeEnergyConsumptionInput - The input type for the summarizeEnergyConsumption function.
 * - SummarizeEnergyConsumptionOutput - The return type for the summarizeEnergyConsumption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeEnergyConsumptionInputSchema = z.object({
  energyConsumptionData: z
    .string()
    .describe(
      'A JSON string containing the weekly energy consumption data. The data should include appliance usage, time of day, and occupancy information.'
    ),
  userPreferences: z
    .string()
    .optional()
    .describe(
      'Optional JSON string containing user preferences related to energy consumption, such as desired temperature settings or appliance usage schedules.'
    ),
});
export type SummarizeEnergyConsumptionInput = z.infer<
  typeof SummarizeEnergyConsumptionInputSchema
>;

const SummarizeEnergyConsumptionOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A detailed summary of the weekly energy consumption patterns, including potential areas for improvement and actionable insights.'
    ),
});
export type SummarizeEnergyConsumptionOutput = z.infer<
  typeof SummarizeEnergyConsumptionOutputSchema
>;

export async function summarizeEnergyConsumption(
  input: SummarizeEnergyConsumptionInput
): Promise<SummarizeEnergyConsumptionOutput> {
  return summarizeEnergyConsumptionFlow(input);
}

const summarizeEnergyConsumptionPrompt = ai.definePrompt({
  name: 'summarizeEnergyConsumptionPrompt',
  input: {schema: SummarizeEnergyConsumptionInputSchema},
  output: {schema: SummarizeEnergyConsumptionOutputSchema},
  prompt: `You are an energy consumption analyst providing a weekly summary of energy usage and suggesting improvements.

Analyze the following energy consumption data:
{{{energyConsumptionData}}}

User Preferences (if available):
{{#if userPreferences}}{{{userPreferences}}}{{else}}No user preferences provided.{{/if}}

Provide a detailed summary of the energy consumption patterns, highlighting potential areas for improvement and actionable insights. Focus on identifying unusual patterns, wastage, and opportunities to optimize energy usage based on user preferences (if provided). Give concrete examples such as \"Consider turning off the lights when you leave the room, as lights are often left on when the room is empty.\"
`,
});

const summarizeEnergyConsumptionFlow = ai.defineFlow(
  {
    name: 'summarizeEnergyConsumptionFlow',
    inputSchema: SummarizeEnergyConsumptionInputSchema,
    outputSchema: SummarizeEnergyConsumptionOutputSchema,
  },
  async input => {
    try {
      const {output} = await summarizeEnergyConsumptionPrompt(input);
      return output!;
    } catch (error) {
      console.error('Error in summarizeEnergyConsumptionFlow:', error);
      throw error;
    }
  }
);
