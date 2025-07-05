"use client";

import { useState } from 'react';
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
import { useI18n } from './i18n-provider';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';


const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export function KeywordSuggester() {
  const { toast } = useToast();
  const { t } = useI18n();
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedKeywordsState, setSuggestedKeywordsState] = useState<string[]>([]);
  const [preview, setPreview] = useState<string | null>(null);

  const formSchema = z.object({
    artworkDescription: z.string().min(10, {
      message: t('KeywordSuggester.descriptionMinError'),
    }),
    artworkImage: z
      .custom<FileList>()
      .refine((files) => files?.length == 1, t('KeywordSuggester.imageRequiredError'))
      .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, t('KeywordSuggester.imageSizeError'))
      .refine(
        (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
        t('KeywordSuggester.imageTypeError')
      ),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      artworkDescription: '',
    },
    reValidateMode: 'onChange',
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
          title: t('KeywordSuggester.successTitle'),
          description: t('KeywordSuggester.successDescription'),
        });
      } else {
        throw new Error("Failed to get keywords from AI response.");
      }
    } catch (error) {
      console.error('Error suggesting keywords:', error);
      toast({
        variant: 'destructive',
        title: t('KeywordSuggester.errorTitle'),
        description: t('KeywordSuggester.errorDescription'),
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
                  <FormLabel className="uppercase">{t('KeywordSuggester.imageLabel')}</FormLabel>
                  <FormControl>
                    <div className="flex items-center justify-center w-full">
                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted transition-colors">
                            {preview ? (
                                <Image src={preview} alt="Artwork preview" width={200} height={200} className="object-contain h-full py-4"/>
                            ) : (
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">{t('KeywordSuggester.uploadLabel')}</span> {t('KeywordSuggester.uploadHint')}</p>
                                    <p className="text-xs text-muted-foreground">{t('KeywordSuggester.uploadTypes')}</p>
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
                  <FormLabel className="uppercase">{t('KeywordSuggester.descriptionLabel')}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t('KeywordSuggester.descriptionPlaceholder')}
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full uppercase" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="mr-2 h-4 w-4" />
              )}
              {isLoading ? t('KeywordSuggester.loadingButton') : t('KeywordSuggester.submitButton')}
            </Button>
          </form>
        </Form>
        
        {suggestedKeywordsState.length > 0 && (
          <div className="mt-8 pt-8 border-t">
            <h3 className="text-lg font-medium font-headline mb-4 uppercase">{t('KeywordSuggester.resultsTitle')}</h3>
            <div className="flex flex-wrap gap-2">
              {suggestedKeywordsState.map((keyword, index) => (
                <Badge key={index} variant="secondary" className="text-sm px-3 py-1 cursor-pointer" onClick={() => navigator.clipboard.writeText(keyword).then(() => toast({title: t('KeywordSuggester.copiedToClipboard', { keyword: keyword }) }))}>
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
