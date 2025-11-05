'use server';

/**
 * @fileOverview A person detection AI agent.
 *
 * - detectPerson - A function that handles person detection from an image.
 * - DetectPersonInput - The input type for the detectPerson function.
 * - DetectPersonOutput - The return type for the detectPerson function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectPersonInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a room, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectPersonInput = z.infer<typeof DetectPersonInputSchema>;

const DetectPersonOutputSchema = z.object({
  personDetected: z.boolean().describe('Whether or not a person is detected in the image.'),
  personCount: z.number().describe('The number of people detected in the image.'),
  error: z.string().optional().describe('An error message if the detection failed.'),
});
export type DetectPersonOutput = z.infer<typeof DetectPersonOutputSchema>;

export async function detectPerson(input: DetectPersonInput): Promise<DetectPersonOutput> {
  return detectPersonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectPersonPrompt',
  input: {schema: DetectPersonInputSchema},
  output: {schema: DetectPersonOutputSchema},
  prompt: `You are an AI assistant that detects if a person is present in an image and counts them. Analyze the provided image and determine if there is a person in it, and if so, how many.

Photo: {{media url=photoDataUri}}`,
});

const detectPersonFlow = ai.defineFlow(
  {
    name: 'detectPersonFlow',
    inputSchema: DetectPersonInputSchema,
    outputSchema: DetectPersonOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (e: any) {
      console.error(e);
      // Check for rate limit error string
      if (e.message && e.message.includes('429 Too Many Requests')) {
        return {
          personDetected: false,
          personCount: 0,
          error: 'Rate limit exceeded. Please wait a moment and try again.',
        };
      }
      return {
        personDetected: false,
        personCount: 0,
        error: 'An unexpected error occurred during detection.',
      };
    }
  }
);
