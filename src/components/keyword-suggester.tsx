"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, Lightbulb, Loader2 } from 'lucide-react';
import { suggestKeywords } from '@/ai/flows/suggest-keywords';


const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const formSchema = z.object({
  artworkDescription: z.string().min(10, {
    message: 'Description must be at least 10 characters.',
  }),
  artworkImage: z
    .custom<FileList>()
    .refine((files) => files?.length == 1, 'Image is required.')
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
      '.jpg, .jpeg, .png and .webp files are accepted.'
    ),
});

export function KeywordSuggester() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedKeywordsState, setSuggestedKeywordsState] = useState<string[]>([]);
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      artworkDescription: '',
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
        setPreview(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestedKeywordsState([]);
    try {
      const artworkDataUri = await fileToBase64(values.artworkImage[0]);
      
      const result = await suggestKeywords({
        artworkDataUri,
        artworkDescription: values.artworkDescription,
      });

      if (result.keywords) {
        setSuggestedKeywordsState(result.keywords);
        toast({
          title: "Keywords Generated!",
          description: "Here are some AI-suggested keywords for your artwork.",
        });
      } else {
        throw new Error("Failed to get keywords from AI response.");
      }
    } catch (error) {
      console.error('Error suggesting keywords:', error);
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: 'Could not generate keywords. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="artworkImage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Artwork Image</FormLabel>
                  <FormControl>
                    <div className="flex items-center justify-center w-full">
                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted transition-colors">
                            {preview ? (
                                <Image src={preview} alt="Artwork preview" width={200} height={200} className="object-contain h-full py-4"/>
                            ) : (
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (MAX. 5MB)</p>
                                </div>
                            )}
                            <Input id="dropzone-file" type="file" className="hidden" 
                                onBlur={field.onBlur}
                                name={field.name}
                                ref={field.ref}
                                onChange={(e) => {
                                    field.onChange(e.target.files);
                                    handleImageChange(e);
                                }}
                            />
                        </label>
                    </div> 
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="artworkDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Artwork Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A vibrant abstract painting with bold strokes of red and blue, evoking a sense of chaotic energy."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Analyzing...' : 'Suggest Keywords'}
            </Button>
          </form>
        </Form>
        
        {suggestedKeywordsState.length > 0 && (
          <div className="mt-8 pt-8 border-t">
            <h3 className="text-lg font-medium font-headline mb-4">Suggested Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {suggestedKeywordsState.map((keyword, index) => (
                <Badge key={index} variant="secondary" className="text-sm px-3 py-1 cursor-pointer" onClick={() => navigator.clipboard.writeText(keyword).then(() => toast({title: `Copied "${keyword}" to clipboard.`}))}>
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
