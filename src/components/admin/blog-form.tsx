
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CalendarIcon } from 'lucide-react';
import { format, parse } from 'date-fns';
import type { Post } from '@/lib/db/types';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import React, { useMemo, useState, useEffect } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import { useI18n } from '../i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

// Import TinyMCE
import 'tinymce/tinymce';
import 'tinymce/models/dom';
import 'tinymce/themes/silver';
import 'tinymce/icons/default';
import 'tinymce/skins/ui/oxide/skin.min.css';
import 'tinymce/skins/content/dark/content.min.css';
import 'tinymce/skins/content/default/content.min.css';


// Import plugins
import 'tinymce/plugins/advlist';
import 'tinymce/plugins/autolink';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/link';
import 'tinymce/plugins/image';
import 'tinymce/plugins/charmap';
import 'tinymce/plugins/preview';
import 'tinymce/plugins/anchor';
import 'tinymce/plugins/searchreplace';
import 'tinymce/plugins/visualblocks';
import 'tinymce/plugins/code';
import 'tinymce/plugins/fullscreen';
import 'tinymce/plugins/insertdatetime';
import 'tinymce/plugins/media';
import 'tinymce/plugins/table';
import 'tinymce/plugins/wordcount';
import 'tinymce/plugins/autoresize';
import 'tinymce/plugins/hr';

// Import Spanish language pack
import 'tinymce/langs/es.js';


interface BlogFormProps {
  initialData: Post | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function BlogForm({ initialData, onSubmit, onCancel }: BlogFormProps) {
  const { t } = useI18n();
  const [isLoading, setIsLoading] = useState(false);
  const [isEditorLoading, setEditorLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  
  const formSchema = useMemo(() => z.object({
    id: z.number().optional(),
    title: z.string().min(3, t('BlogForm.titleMinError')),
    category: z.string().min(1, t('BlogForm.categoryRequiredError')),
    author: z.string().min(1, t('BlogForm.authorRequiredError')),
    date: z.date(),
    excerpt: z.string().min(10, t('BlogForm.excerptMinError')),
    content: z.string().min(15, t('BlogForm.contentMinError')),
    imageUrl: z.string().url(t('BlogForm.imageUrlError')),
    imageHint: z.string().optional(),
  }), [t]);

  type BlogFormValues = z.infer<typeof formSchema>;

  const defaultValues = useMemo(() => {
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
      imageUrl: '',
      imageHint: '',
    };
  }, [initialData]);

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const imageUrl = form.watch('imageUrl');

  useEffect(() => {
    form.reset(defaultValues);
    setImageError(false);
  }, [initialData, defaultValues, form]);

  useEffect(() => {
    setImageError(false);
  }, [imageUrl]);

  const handleSubmit = async (values: BlogFormValues) => {
    setIsLoading(true);
    
    const submissionData = {
      ...values,
      date: format(values.date, 'MMMM d, yyyy'),
    };
    
    await onSubmit(submissionData);
    setIsLoading(false);
  };
  
  const contentError = form.formState.errors.content;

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
                    <FormLabel>{t('BlogForm.imageUrlLabel')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('BlogForm.imageUrlPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {imageUrl && !imageError && (
                <div className="relative aspect-video rounded-md overflow-hidden border">
                  <Image
                    src={imageUrl}
                    alt={t('BlogForm.imagePreviewAlt')}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                    onError={() => setImageError(true)}
                  />
                </div>
              )}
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
                    <Textarea placeholder={t('BlogForm.excerptPlaceholder')} rows={3} {...field} />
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
                    <div>
                      {isEditorLoading && (
                        <div className="flex items-center justify-center min-h-[350px] w-full rounded-md border border-input bg-background p-3 text-sm">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      )}
                      <div className={cn(isEditorLoading ? 'hidden' : 'block')}>
                        <Editor
                          apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
                          onInit={() => setEditorLoading(false)}
                          value={field.value}
                          onEditorChange={(content) => {
                            field.onChange(content);
                          }}
                          init={{
                            min_height: 350,
                            menubar: true,
                            language: 'es',
                            plugins: [
                              'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                              'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                              'insertdatetime', 'media', 'table', 'wordcount', 'autoresize', 'hr'
                            ],
                            toolbar: 'undo redo | blocks | ' +
                              'bold italic underline strikethrough | forecolor backcolor | ' +
                              'alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | ' +
                              'link image media table hr | removeformat',
                            content_style: 'body { font-family:REM,sans-serif; font-size:16px }',
                            skin: 'oxide-dark',
                            content_css: 'dark',
                            autoresize_bottom_margin: 40,
                          }}
                        />
                      </div>
                    </div>
                  </FormControl>
                  {contentError && <FormMessage>{contentError.message}</FormMessage>}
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
