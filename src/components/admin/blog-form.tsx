
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CalendarIcon, Upload } from 'lucide-react';
import { format, parse } from 'date-fns';
import type { Post } from '@/lib/db/types';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import React, { useMemo, useState, useEffect } from 'react';
import { useI18n } from '../i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { TiptapEditor } from './tiptap-editor';


interface BlogFormProps {
  initialData: Post | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export function BlogForm({ initialData, onSubmit, onCancel }: BlogFormProps) {
  const { t } = useI18n();
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(initialData?.imageUrl || null);
  
  const formSchema = useMemo(() => z.object({
    id: z.number().optional(),
    title: z.string().min(3, t('BlogForm.titleMinError')),
    category: z.string().min(1, t('BlogForm.categoryRequiredError')),
    author: z.string().min(1, t('BlogForm.authorRequiredError')),
    date: z.date(),
    excerpt: z.string().min(10, t('BlogForm.excerptMinError')),
    content: z.string().min(15, t('BlogForm.contentMinError')),
    imageUrl: z.any()
      .refine((val) => {
          if (!initialData) return val instanceof FileList && val.length > 0;
          return typeof val === 'string' || (val instanceof FileList && val.length > 0);
      }, t('BlogForm.imageRequiredError'))
      .refine((val) => {
          if (val instanceof FileList && val.length > 0) return val[0].size <= MAX_FILE_SIZE;
          return true;
      }, t('BlogForm.imageSizeError'))
      .refine((val) => {
          if (val instanceof FileList && val.length > 0) return ACCEPTED_IMAGE_TYPES.includes(val[0].type);
          return true;
      }, t('BlogForm.imageTypeError')),
    imageHint: z.string().optional(),
  }), [t, initialData]);

  type BlogFormValues = z.infer<typeof formSchema>;

  const defaultValues = useMemo((): BlogFormValues => {
    if (initialData) {
      return {
        ...initialData,
        date: parse(initialData.date, 'MMMM d, yyyy', new Date()),
        imageHint: initialData.imageHint ?? '',
        content: initialData.content || '',
      };
    }
    return {
      title: '',
      category: '',
      author: 'Jesús Konde',
      date: new Date(),
      excerpt: '',
      content: '',
      imageUrl: undefined,
      imageHint: '',
    };
  }, [initialData]);

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues as any);
    setPreview(initialData?.imageUrl || null);
  }, [initialData, defaultValues, form]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    } else {
        setPreview(initialData?.imageUrl || null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (error) => reject(error);
  });

  const handleSubmit = async (values: BlogFormValues) => {
    setIsLoading(true);
    
    let submissionData: any = {
      ...values,
      date: format(values.date, 'MMMM d, yyyy'),
    };

    if (values.imageUrl instanceof FileList && values.imageUrl.length > 0) {
        const file = values.imageUrl[0];
        submissionData.imageUrl = await fileToBase64(file);
    }
    
    await onSubmit(submissionData);
    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 py-4">
        
        <Card>
          <CardHeader>
            <CardTitle>{t('BlogForm.mainDetails')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('BlogForm.titleLabel')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('BlogForm.titlePlaceholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('BlogForm.categoryLabel')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('BlogForm.categoryPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="author"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('BlogForm.authorLabel')}</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly className="bg-muted cursor-not-allowed" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col pt-2">
                  <FormLabel>{t('BlogForm.dateLabel')}</FormLabel>
                    <Popover>
                        <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                )}
                                >
                                {field.value ? (
                                    format(field.value, "MMMM d, yyyy")
                                ) : (
                                    <span>{t('BlogForm.datePlaceholder')}</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                date > new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>{t('BlogForm.featuredImage')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                  <FormItem>
                      <FormLabel className="sr-only">{t('BlogForm.imageUrlLabel')}</FormLabel>
                      <FormControl>
                          <div className="flex items-center justify-center w-full">
                              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted transition-colors">
                                  {preview ? (
                                      <Image src={preview} alt={t('BlogForm.imagePreviewAlt')} width={200} height={200} className="object-contain h-full py-4"/>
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
                                      accept={ACCEPTED_IMAGE_TYPES.join(',')}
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
              name="imageHint"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('BlogForm.imageHintLabel')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('BlogForm.imageHintPlaceholder')} {...field} value={field.value ?? ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('BlogForm.contentSection')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="excerpt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('BlogForm.excerptLabel')}</FormLabel>
                  <FormControl>
                    <textarea rows={3} {...field} className={cn(
                      'flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm'
                    )} placeholder={t('BlogForm.excerptPlaceholder')} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('BlogForm.contentLabel')}</FormLabel>
                  <FormControl>
                    <TiptapEditor content={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isLoading}>{t('BlogForm.cancelButton')}</Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? t('BlogForm.saveButton') : t('BlogForm.createButton')}
          </Button>
        </div>
      </form>
    </Form>
  );
}

    