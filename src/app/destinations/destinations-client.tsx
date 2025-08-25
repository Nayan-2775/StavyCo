"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getDestinationSuggestions } from "@/ai/flows/destination-suggestions";
import type { DestinationSuggestionsOutput } from "@/ai/flows/destination-suggestions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2, Lightbulb } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  preferences: z.string().min(20, "Please provide more details about your preferences (min 20 characters)."),
  pastBookingData: z.string().optional(),
  availablePropertyFeatures: z.string().optional(),
});

export function DestinationsClient() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<DestinationSuggestionsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      preferences: "I'm looking for a relaxing beach vacation for two people. We enjoy quiet beaches, good food, and maybe some light hiking. Our budget is flexible.",
      pastBookingData: "Last year we went to a quiet resort in Cancun. The year before, a boutique hotel in Santorini.",
      availablePropertyFeatures: "Pool, free breakfast, gym, ocean view, pet-friendly, free parking",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      setError(null);
      setResult(null);
      try {
        const response = await getDestinationSuggestions({
          ...values,
          pastBookingData: values.pastBookingData || "No past booking data provided.",
          availablePropertyFeatures: values.availablePropertyFeatures || "Standard features available.",
        });
        setResult(response);
      } catch (e) {
        setError("An error occurred while generating suggestions. Please try again.");
        console.error(e);
      }
    });
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Describe Your Dream Trip</CardTitle>
          <CardDescription>The more details you provide, the better our suggestions will be.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., family-friendly, adventurous, relaxing, budget-conscious..."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="pastBookingData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Past Trips (optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Loved the quiet vibe of our cabin in the Alps..." rows={3} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="availablePropertyFeatures"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Desired Features (optional)</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., Pool, Pet-friendly..." {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Get Suggestions
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="lg:mt-0">
        <Card className="min-h-[300px]">
            <CardHeader>
                <CardTitle>Your Personalized Suggestions</CardTitle>
                <CardDescription>Based on your input, here's what our AI recommends.</CardDescription>
            </CardHeader>
            <CardContent>
                {isPending && (
                <div className="flex flex-col items-center justify-center space-y-4 p-8 text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">Our AI is crafting the perfect trip for you...</p>
                </div>
                )}
                {error && (
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
                )}
                {!isPending && !result && !error && (
                    <div className="text-center text-muted-foreground p-8">
                        Your travel ideas will appear here.
                    </div>
                )}
                {result && (
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Suggested Destinations:</h3>
                        <ul className="list-disc list-inside space-y-1">
                            {result.destinations.map((dest, i) => (
                            <li key={i}>{dest}</li>
                            ))}
                        </ul>
                    </div>
                    <Separator />
                    <div>
                        <h3 className="text-lg font-semibold mb-2 flex items-center">
                            <Lightbulb className="mr-2 h-5 w-5 text-yellow-500" />
                            AI's Reasoning
                        </h3>
                        <p className="text-sm text-foreground/80 whitespace-pre-wrap">{result.reasoning}</p>
                    </div>
                </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
import { Input } from "@/components/ui/input";

