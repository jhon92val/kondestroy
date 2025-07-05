
'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Upload, CalendarIcon, X } from 'lucide-react';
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
import { useToast } from '@/hooks/use-toast';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

type ImageInfo = { imageUrl: string; width: number; height: number };

const formSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  category: z.string().min(1, 'Category is required.'),
  subcategory: z.string().optional(),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  date: z.date(),
  imageUrls: z.string().min(1, 'At least one image is required.'),
});

type PortfolioFormValues = z.infer<typeof formSchema>;

interface PortfolioFormProps {
  initialData: PortfolioItem | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function PortfolioForm({ initialData, onSubmit, onCancel }: PortfolioFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState<ImageInfo[]>([]);
  const { toast } = useToast();
  
  const defaultValues = useMemo(() => {
    if (initialData) {
      return {
        ...initialData,
        date: parse(initialData.date, 'MMMM yyyy', new Date()),
        imageUrls: initialData.imageUrls || '[]',
      };
    }
    return {
      title: '',
      category: 'graphic design',
      subcategory: '',
      description: '',
      date: new Date(),
      imageUrls: '[]',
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
    form.setValue('imageUrls', JSON.stringify(images));
  }, [images, form]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        if (file.size > MAX_FILE_SIZE) {
          toast({ variant: 'destructive', title: 'File too large', description: `${file.name} is larger than 10MB.` });
          return;
        }
        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
          toast({ variant: 'destructive', title: 'Invalid file type', description: `${file.name} has an unsupported type.` });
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

  const handleSubmit = async (values: PortfolioFormValues) => {
    setIsLoading(true);
    
    if(images.length === 0) {
      form.setError('imageUrls', { type: 'manual', message: 'At least one image is required.' });
      setIsLoading(false);
      return;
    }

    const submissionData = {
      ...values,
      date: format(values.date, 'MMMM yyyy'),
      imageUrls: JSON.stringify(images),
    };
    
    await onSubmit(submissionData);
    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 py-4">
        <FormItem>
          <FormLabel>IMAGES</FormLabel>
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
              <Input 
                id="dropzone-file" 
                type="file" 
                multiple
                className="hidden" 
                accept={ACCEPTED_IMAGE_TYPES.join(',')}
                onChange={handleImageChange}
              />
            </label>
          </div>
          <FormField
            control={form.control}
            name="imageUrls"
            render={() => <FormMessage />}
          />
        </FormItem>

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
