// destination-suggestions.ts
'use server';

/**
 * @fileOverview Provides AI-powered destination suggestions based on user preferences and past booking data.
 *
 * - getDestinationSuggestions - A function that generates destination suggestions.
 * - DestinationSuggestionsInput - The input type for the getDestinationSuggestions function.
 * - DestinationSuggestionsOutput - The return type for the getDestinationSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DestinationSuggestionsInputSchema = z.object({
  preferences: z
    .string()
    .describe(
      'A description of the users preferences, including desired activities, budget, travel style, and any specific interests.'
    ),
  pastBookingData: z
    .string()
    .describe(
      'A summary of the users past booking data, including destinations, dates, travel companions, and property types.'
    ),
  availablePropertyFeatures: z
    .string()
    .describe(
      'A list of available property features to use when deciding to recommend properties, such as pool, free breakfast, gym, etc.'
    ),
});
export type DestinationSuggestionsInput = z.infer<typeof DestinationSuggestionsInputSchema>;

const DestinationSuggestionsOutputSchema = z.object({
  destinations: z
    .array(z.string())
    .describe(
      'A list of suggested destinations based on the users preferences and past booking data.'
    ),
  reasoning: z
    .string()
    .describe(
      'The AI agents reasoning for the suggested destinations based on the provided data and property features.'
    ),
});
export type DestinationSuggestionsOutput = z.infer<typeof DestinationSuggestionsOutputSchema>;

export async function getDestinationSuggestions(
  input: DestinationSuggestionsInput
): Promise<DestinationSuggestionsOutput> {
  return destinationSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'destinationSuggestionsPrompt',
  input: {schema: DestinationSuggestionsInputSchema},
  output: {schema: DestinationSuggestionsOutputSchema},
  prompt: `You are a travel expert providing destination suggestions to users based on their preferences and past booking data.

  Consider the users stated preferences, their past booking history, and available property features to provide the best possible destination suggestions.

  User Preferences: {{{preferences}}}
  Past Booking Data: {{{pastBookingData}}}
  Available Property Features: {{{availablePropertyFeatures}}}

  Provide a list of destinations that align with the users interests and a brief explanation for each suggestion.
  Include a reasoning section explaining why these destinations are good matches.

  Format your response as a JSON object with destinations and reasoning fields.
  `, // Changed template string to comply with Handlebars
});

const destinationSuggestionsFlow = ai.defineFlow(
  {
    name: 'destinationSuggestionsFlow',
    inputSchema: DestinationSuggestionsInputSchema,
    outputSchema: DestinationSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
