'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail as MailIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from'@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
const contactHero = 'https://images.unsplash.com/photo-1586618761884-a062d527523f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169';

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100, { message: "Name must be less than 100 characters" }),
  email: z.string().trim().email({ message: "Invalid email address" }).max(255, { message: "Email must be less than 255 characters" }),
  subject: z.string().trim().min(1, { message: "Subject is required" }).max(200, { message: "Subject must be less than 200 characters" }),
  message: z.string().trim().min(1, { message: "Message is required" }).max(1000, { message: "Message must be less than 1000 characters" })
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactSection = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = (data: ContactFormData) => {
    console.log('Form submitted:', data);
    toast.success('Message sent successfully! We will get back to you soon.');
    reset();
  };

  return (
    <section id="#contact" className="relative md:-mx-20 lg:-mx-20">
      {/* Hero Section */}
      <div
        className="relative h-[400px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${contactHero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-wider mb-2">
            CONNECT WITH US
          </p>
          <h1 className="text-5xl md:text-6xl font-bold">Contact Us</h1>
        </div>
      </div>

      {/* Contact Form and Info Section */}
      <div className="md:mx-20 lg:mx-20 mx-2 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Info */}
          <div>
            <h2 className="text-4xl font-bold text-header mb-6">
              Ready to help you!
            </h2>
            <p className="text-muted-foreground mb-8">
              We're here to help and answer any question you might have.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-foreground font-medium">
                    Nimantran Homestay Urgam,
                    <br />
                    Urgam, Joshimath <br /> Chamoli, Uttarakhand
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-foreground font-medium">+91 81269 78639</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MailIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-foreground font-medium">
                    nimantranhomestayurgam@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-primary rounded-2xl p-8 shadow-xl">
            <h3 className="text-3xl font-bold text-white mb-8">
              Looking for any help?
            </h3>

            {/* <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <Input
                  {...register('name')}
                  placeholder="Your Name *"
                  className="bg-white border-0 h-12 text-foreground placeholder:text-muted-foreground"
                />
                {errors.name && (
                  <p className="text-white text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Input
                  {...register('email')}
                  type="email"
                  placeholder="Your Email *"
                  className="bg-white border-0 h-12 text-foreground placeholder:text-muted-foreground"
                />
                {errors.email && (
                  <p className="text-white text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <Input
                  {...register('subject')}
                  placeholder="Subject *"
                  className="bg-white border-0 h-12 text-foreground placeholder:text-muted-foreground"
                />
                {errors.subject && (
                  <p className="text-white text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <Textarea
                  {...register('message')}
                  placeholder="Message *"
                  rows={6}
                  className="bg-white border-0 text-foreground placeholder:text-muted-foreground resize-none"
                />
                {errors.message && (
                  <p className="text-white text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 h-12"
              >
                <MailIcon className="mr-2 h-5 w-5" />
                Send message
              </Button>
            </form> */}

            <form
              onSubmit={handleSubmit((data) => {
                const subject = encodeURIComponent(data.subject);
                const body = encodeURIComponent(
                  `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
                );
                window.location.href = `mailto:navneetpatwal8006@gmail.com?subject=${subject}&body=${body}`;
              })}
              className="space-y-6"
            >
              <div>
                <Input
                  {...register("name")}
                  placeholder="Your Name *"
                  className="bg-white border-0 h-12 text-foreground placeholder:text-muted-foreground"
                />
                {errors.name && (
                  <p className="text-white text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="Your Email *"
                  className="bg-white border-0 h-12 text-foreground placeholder:text-muted-foreground"
                />
                {errors.email && (
                  <p className="text-white text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Input
                  {...register("subject")}
                  placeholder="Subject *"
                  className="bg-white border-0 h-12 text-foreground placeholder:text-muted-foreground"
                />
                {errors.subject && (
                  <p className="text-white text-sm mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <Textarea
                  {...register("message")}
                  placeholder="Message *"
                  rows={6}
                  className="bg-white border-0 text-foreground placeholder:text-muted-foreground resize-none"
                />
                {errors.message && (
                  <p className="text-white text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 h-12"
              >
                <MailIcon className="mr-2 h-5 w-5" />
                Send message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};