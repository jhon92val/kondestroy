"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useI18n } from "./i18n-provider";

export function HomeContactForm() {
  const { toast } = useToast();
  const { t } = useI18n();
  const [isLoading, setIsLoading] = useState(false);

  const formSchema = z.object({
    name: z.string().min(2, { message: t('ContactForm.nameMinError') }),
    email: z.string().email({ message: t('ContactForm.emailInvalidError') }),
    message: z.string().min(10, { message: t('ContactForm.messageMinError') }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    toast({
      title: t('ContactForm.successTitle'),
      description: t('ContactForm.successDescription'),
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <div className="flex bg-[#EAEAEA] rounded-sm overflow-hidden h-12 items-center">
                <span className="px-4 font-bold uppercase tracking-widest text-sm shrink-0 text-gray-600">{t('HomeContactForm.nameLabel')}</span>
                <div className="w-px bg-gray-400 self-stretch my-2" />
                <FormControl>
                  <Input {...field} className="bg-transparent border-0 rounded-none text-black placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 flex-grow h-full px-4" />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
               <div className="flex bg-[#EAEAEA] rounded-sm overflow-hidden h-12 items-center">
                <span className="px-4 font-bold uppercase tracking-widest text-sm shrink-0 text-gray-600">{t('HomeContactForm.emailLabel')}</span>
                <div className="w-px bg-gray-400 self-stretch my-2" />
                <FormControl>
                  <Input type="email" {...field} className="bg-transparent border-0 rounded-none text-black placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 flex-grow h-full px-4" />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <div className="rounded-sm overflow-hidden">
                <div className="bg-[#EAEAEA]">
                   <span className="px-4 py-3 font-bold uppercase tracking-widest text-sm shrink-0 text-primary flex items-center">{t('HomeContactForm.messageLabel')}</span>
                </div>
                <FormControl>
                  <Textarea 
                    {...field} 
                    rows={5} 
                    className="bg-white border-0 rounded-none text-black placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 w-full p-4"
                    placeholder={t('ContactForm.messagePlaceholder')}
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest py-6 text-base" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          {isLoading ? t('ContactForm.sendingButton') : t('HomeContactForm.sendButton')}
        </Button>
      </form>
    </Form>
  );
}
