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
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { useI18n } from "./i18n-provider";

export function ContactForm() {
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
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    // Mock API call to simulate sending a message
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);

    console.log("Form submitted with values:", values);
    toast({
      title: t('ContactForm.successTitle'),
      description: t('ContactForm.successDescription'),
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('ContactForm.nameLabel')}</FormLabel>
              <FormControl>
                <Input placeholder={t('ContactForm.namePlaceholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('ContactForm.emailLabel')}</FormLabel>
              <FormControl>
                <Input type="email" placeholder={t('ContactForm.emailPlaceholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('ContactForm.messageLabel')}</FormLabel>
              <FormControl>
                <Textarea placeholder={t('ContactForm.messagePlaceholder')} {...field} rows={5} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full uppercase" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Send className="mr-2 h-4 w-4" />
          )}
          {isLoading ? t('ContactForm.sendingButton') : t('ContactForm.sendButton')}
        </Button>
      </form>
    </Form>
  );
}
