
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CalendarIcon, Upload, X } from 'lucide-react';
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
import { useToast } from '@/hooks/use-toast';


interface BlogFormProps {
  initialData: Post | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

type ImageInfo = { imageUrl: string; width: number; height: number };

const formSchema = z.object({
    id: z.number().optional(),
    title: z.string().min(3, 'Title must be at least 3 characters.'),
    category: z.string().min(1, 'Category is required.'),
    author: z.string().min(1, 'Author is required.'),
    date: z.date(),
    excerpt: z.string().min(10, 'Excerpt must be at least 10 characters.'),
    content: z.string().min(15, 'Content must be at least 15 characters.'),
    imageUrls: z.string().min(1, 'At least one image is required.'),
    imageHint: z.string().optional(),
  });

type BlogFormValues = z.infer<typeof formSchema>;

export function BlogForm({ initialData, onSubmit, onCancel }: BlogFormProps) {
  const { t } = useI18n();
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState<ImageInfo[]>([]);
  const { toast } = useToast();
  
  const defaultValues = useMemo((): BlogFormValues => {
    if (initialData) {
      return {
        ...initialData,
        date: parse(initialData.date, 'MMMM d, yyyy', new Date()),
        imageUrls: initialData.imageUrls || '[]',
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
      imageUrls: '[]',
      imageHint: '',
    };
  }, [initialData]);

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        ...initialData,
        date: parse(initialData.date, 'MMMM d, yyyy', new Date()),
        imageUrls: initialData.imageUrls || '[]',
      });
      try {
        setImages(JSON.parse(initialData.imageUrls || '[]'));
      } catch {
        setImages([]);
      }
    } else {
      form.reset(defaultValues);
      setImages([]);
    }
  }, [initialData, form, defaultValues]);

  useEffect(() => {
    form.setValue('imageUrls', JSON.stringify(images), { shouldValidate: true });
  }, [images, form]);


  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        if (file.size > MAX_FILE_SIZE) {
          toast({ variant: 'destructive', title: t('BlogForm.imageSizeError'), description: `${file.name} is larger than 5MB.` });
          return;
        }
        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
          toast({ variant: 'destructive', title: t('BlogForm.imageTypeError'), description: `${file.name} has an unsupported type.` });
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          const img = document.createElement('img');
          img.onload = () => {
            setImages(prev => [...prev, { imageUrl: result, width: img.width, height: img.height }]);
          };
          img.src = result;
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };


  const handleSubmit = async (values: BlogFormValues) => {
    setIsLoading(true);
    
    if (images.length === 0) {
      form.setError('imageUrls', { type: 'manual', message: t('BlogForm.imageRequiredError') });
      setIsLoading(false);
      return;
    }

    let submissionData: any = {
      ...values,
      date: format(values.date, 'MMMM d, yyyy'),
      imageUrls: JSON.stringify(images),
    };
    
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
            <FormItem>
              <FormLabel className="sr-only">{t('BlogForm.imageUrlLabel')}</FormLabel>
              <div className="grid grid-cols-3 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative group aspect-square">
                    <Image src={image.imageUrl} alt={`preview ${index}`} fill className="object-cover rounded-md" />
                    <Button 
                      type="button" 
                      variant="destructive" 
                      size="icon" 
                      className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeImage(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full aspect-square border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted transition-colors">
                  <div className="flex flex-col items-center justify-center">
                    <Upload className="w-8 h-8 text-muted-foreground" />
                  </div>
                   <Input id="dropzone-file" type="file" multiple className="hidden" 
                      accept={ACCEPTED_IMAGE_TYPES.join(',')}
                      onChange={handleImageChange}
                  />
                </label>
              </div>
              <FormField
                control={form.control}
                name="imageUrls"
                render={() => (
                  <FormMessage />
                )}
              />
            </FormItem>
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
