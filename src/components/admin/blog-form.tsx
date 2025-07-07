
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
import 'tinymce/plugins/help';

const formSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  category: z.string().min(1, 'Category is required.'),
  author: z.string().min(1, 'Author is required.'),
  date: z.date(),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 characters.'),
  content: z.string().min(15, 'Content must be at least 15 characters.'),
  imageUrl: z.string().url('A valid image URL is required.'),
  imageHint: z.string().optional(),
});

type BlogFormValues = z.infer<typeof formSchema>;

interface BlogFormProps {
  initialData: Post | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function BlogForm({ initialData, onSubmit, onCancel }: BlogFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isEditorLoading, setEditorLoading] = useState(true);
  
  const defaultValues = useMemo(() => {
    if (initialData) {
      return {
        ...initialData,
        date: parse(initialData.date, 'MMMM d, yyyy', new Date()),
        imageHint: initialData.imageHint ?? '',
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

  useEffect(() => {
    form.reset(defaultValues);
  }, [initialData, defaultValues, form]);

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
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>TITLE</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Behind the Scenes" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
                <FormItem>
                <FormLabel>CATEGORY</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Branding" {...field} />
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
                <FormLabel>AUTHOR</FormLabel>
                <FormControl>
                    <Input {...field} />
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
              <FormLabel>DATE</FormLabel>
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
                                <span>Pick a date</span>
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

        <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>IMAGE URL</FormLabel>
              <FormControl>
                <Input placeholder="https://placehold.co/1200x600.png" {...field} />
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
              <FormLabel>IMAGE HINT (for AI)</FormLabel>
              <FormControl>
                <Input placeholder="e.g., branding moodboard" {...field} value={field.value ?? ''} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="excerpt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>EXCERPT</FormLabel>
              <FormControl>
                <Textarea placeholder="A short summary of the post..." rows={3} {...field} />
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
              <FormLabel>CONTENT</FormLabel>
              <FormControl>
                <div>
                  {isEditorLoading && (
                    <div className="flex items-center justify-center min-h-[350px] w-full rounded-md border border-input bg-background p-3 text-sm">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  )}
                  <div className={cn(isEditorLoading ? 'hidden' : 'block')}>
                    <Editor
                      onInit={() => setEditorLoading(false)}
                      value={field.value}
                      onEditorChange={(content) => {
                        field.onChange(content);
                      }}
                      init={{
                        height: 350,
                        menubar: false,
                        plugins: [
                          'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                          'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                          'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
                        ],
                        toolbar: 'undo redo | blocks | ' +
                          'bold italic forecolor | alignleft aligncenter ' +
                          'alignright alignjustify | bullist numlist outdent indent | ' +
                          'removeformat | help',
                        content_style: 'body { font-family:REM,sans-serif; font-size:16px }',
                        skin: false,
                        content_css: 'dark',
                      }}
                    />
                  </div>
                </div>
              </FormControl>
              {contentError && <FormMessage>{contentError.message}</FormMessage>}
            </FormItem>
          )}
        />
        
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isLoading}>Cancel</Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? 'SAVE CHANGES' : 'CREATE POST'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
