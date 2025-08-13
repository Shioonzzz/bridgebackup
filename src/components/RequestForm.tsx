import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { postToWebhook, type RequestData } from "@/lib/postToWebhook";
import { toast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  category: z.enum(["Consultation", "Demo", "Technical Support"], {
    required_error: "Please select a category",
  }),
  message: z.string().min(10, "Please add a short message"),
  agree_policy: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the privacy policy" }),
  }),
  company: z.string().max(0).optional(), // honeypot must stay empty
});

type FormValues = z.infer<typeof formSchema>;

const RequestForm = () => {
  const [status, setStatus] = useState<null | { type: "success" | "error"; message: string }>(null);

  const defaultValues = {
    category: undefined,
    agree_policy: false,
    company: "",
  } satisfies Partial<FormValues>;

  const { control, handleSubmit, register, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const onSubmit = async (values: FormValues) => {
    setStatus(null);

    if (values.company && values.company.length > 0) {
      // spam
      return;
    }

    const payload: RequestData = {
      name: values.name,
      email: values.email,
      phone: values.phone || null,
      category: values.category,
      message: values.message,
    };

    try {
      await postToWebhook(payload);
      toast({ title: "Request sent", description: "Your request has been sent. We will contact you soon." });
      setStatus({ type: "success", message: "Your request has been sent. We will contact you soon." });
      reset();
    } catch (e: unknown) {
      console.error(e);
      const msg = e instanceof Error ? e.message : "Something went wrong. Please try again.";
      toast({ title: "Submission failed", description: msg });
      setStatus({ type: "error", message: msg });
    }
  };

  return (
    <section id="request-form" className="container mx-auto px-6 py-16" aria-labelledby="request-heading">
      <Card className="w-full max-w-3xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} aria-busy={isSubmitting}>
          <CardHeader>
            <CardTitle id="request-heading">Submit Request</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {/* honeypot */}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register("company")} />

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2" htmlFor="name">Name</label>
                <Input id="name" placeholder="Your name" {...register("name")} aria-invalid={!!errors.name} />
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm mb-2" htmlFor="email">Email</label>
                <Input id="email" type="email" placeholder="you@company.com" {...register("email")} aria-invalid={!!errors.email} />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2" htmlFor="phone">Phone (optional)</label>
                <Input id="phone" placeholder="+1 555 000" {...register("phone")} />
              </div>
              <div>
                <label className="block text-sm mb-2">Category</label>
                <Controller
                  control={control}
                  name="category"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger aria-invalid={!!errors.category}>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Consultation">Consultation</SelectItem>
                        <SelectItem value="Demo">Demo</SelectItem>
                        <SelectItem value="Technical Support">Technical Support</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.category && <p className="text-xs text-destructive mt-1">{errors.category.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2" htmlFor="message">Message</label>
              <Textarea id="message" placeholder="Tell us what you need" rows={5} {...register("message")} aria-invalid={!!errors.message} />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
            </div>

            <div className="flex items-center gap-2">
              <Controller
                control={control}
                name="agree_policy"
                render={({ field }) => (
                  <Checkbox id="agree_policy" checked={field.value} onCheckedChange={field.onChange} />
                )}
              />
              <label htmlFor="agree_policy" className="text-sm select-none">
                I agree to the <a href="/privacy-policy" className="underline">privacy policy</a>
              </label>
            </div>
            {errors.agree_policy && <p className="text-xs text-destructive">{errors.agree_policy.message}</p>}

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" variant="hero" size="lg" disabled={isSubmitting} aria-disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send Request"}
              </Button>
              <span className="text-xs text-muted-foreground">We’ll get back to you promptly.</span>
            </div>

            {status && (
              <Alert variant={status.type === "error" ? "destructive" : "default"} className="mt-4">
                <AlertTitle>{status.type === "error" ? "Error" : "Success"}</AlertTitle>
                <AlertDescription>{status.message}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </form>
      </Card>
    </section>
  );
};

export default RequestForm;
