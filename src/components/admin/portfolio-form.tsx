
'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Upload, CalendarIcon } from 'lucide-react';
import { format, parse } from 'date-fns';
import type { PortfolioItem } from '@/lib/db/types';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';


const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const formSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  category: z.string().min(1, 'Category is required.'),
  subcategory: z.string().optional(),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  date: z.date(),
  imageUrl: z.string().min(1, 'Image is required.'),
  width: z.number().default(800),
  height: z.number().default(600),
});

type PortfolioFormValues = z.infer<typeof formSchema>;

interface PortfolioFormProps {
  initialData: PortfolioItem | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function PortfolioForm({ initialData, onSubmit, onCancel }: PortfolioFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  
  const defaultValues = useMemo(() => {
    if (initialData) {
      return {
        ...initialData,
        date: parse(initialData.date, 'MMMM yyyy', new Date()),
      };
    }
    return {
      title: '',
      category: 'graphic design',
      subcategory: '',
      description: '',
      date: new Date(),
      imageUrl: '',
      width: 800,
      height: 600,
    };
  }, [initialData]);

  const form = useForm<PortfolioFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        ...initialData,
        date: parse(initialData.date, 'MMMM yyyy', new Date()),
      });
      setPreview(initialData.imageUrl);
    } else {
      form.reset(defaultValues);
      setPreview(null);
    }
  }, [initialData, form, defaultValues]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        form.setValue('imageUrl', result, { shouldValidate: true });

        const img = document.createElement('img');
        img.onload = () => {
          form.setValue('width', img.width);
          form.setValue('height', img.height);
        };
        img.src = result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (values: PortfolioFormValues) => {
    setIsLoading(true);
    
    const submissionData = {
      ...values,
      date: format(values.date, 'MMMM yyyy'),
    };
    
    await onSubmit(submissionData);
    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 py-4">
        <FormField
          control={form.control}
          name="imageUrl"
          render={() => (
            <FormItem>
              <FormLabel>IMAGE</FormLabel>
              <FormControl>
                <div className="flex items-center justify-center w-full">
                  <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted transition-colors">
                    {preview ? (
                      <Image src={preview} alt="Artwork preview" width={150} height={150} className="object-contain h-full py-2"/>
                    ) : (
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span></p>
                        <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (MAX. 10MB)</p>
                      </div>
                    )}
                    <Input 
                      id="dropzone-file" 
                      type="file" 
                      className="hidden" 
                      accept={ACCEPTED_IMAGE_TYPES.join(',')}
                      onChange={handleImageChange}
                    />
                  </label>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
                <FormItem>
                <FormLabel>TITLE</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Abstract Forms" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>CATEGORY</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="graphic design">Graphic Design</SelectItem>
                      <SelectItem value="photography">Photography</SelectItem>
                      <SelectItem value="collage">Collage</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="subcategory"
            render={({ field }) => (
                <FormItem>
                <FormLabel>SUBCATEGORY (OPTIONAL)</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Posters" {...field} value={field.value ?? ''} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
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
                                    format(field.value, "MMMM yyyy")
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
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>DESCRIPTION</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe the portfolio item..." rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isLoading}>Cancel</Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? 'SAVE CHANGES' : 'CREATE ITEM'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
