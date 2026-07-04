import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateContactMessage } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email address"),
  message: z.string().min(1, "Message is required"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const { toast } = useToast();
  const mutation = useCreateContactMessage();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = (values: ContactFormValues) => {
    mutation.mutate(
      { data: values },
      {
        onSuccess: () => {
          toast({
            title: "Message sent",
            description: "Thanks for reaching out — I'll get back to you soon.",
          });
          form.reset();
        },
        onError: () => {
          toast({
            title: "Something went wrong",
            description: "Your message couldn't be sent. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="w-full text-left flex flex-col gap-6"
      data-testid="form-contact"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Name
          </label>
          <Input
            id="name"
            placeholder="Your name"
            data-testid="input-name"
            {...form.register("name")}
          />
          {form.formState.errors.name && (
            <span className="text-xs text-destructive">{form.formState.errors.name.message}</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            data-testid="input-email"
            {...form.register("email")}
          />
          {form.formState.errors.email && (
            <span className="text-xs text-destructive">{form.formState.errors.email.message}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Message
        </label>
        <Textarea
          id="message"
          placeholder="Tell me about your project or opportunity..."
          rows={5}
          data-testid="input-message"
          {...form.register("message")}
        />
        {form.formState.errors.message && (
          <span className="text-xs text-destructive">{form.formState.errors.message.message}</span>
        )}
      </div>

      <Button
        type="submit"
        disabled={mutation.isPending}
        data-testid="button-submit-contact"
        className="self-start px-8 py-6 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
      >
        {mutation.isPending ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send size={18} /> Send Message
          </>
        )}
      </Button>
    </form>
  );
}
