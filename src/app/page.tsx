import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, GraduationCap, PenTool, Search, Star, MessageSquare, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

const services = [
  {
    title: 'Full Application Assistance',
    description: 'Comprehensive support for Masters, Bachelor, or PhD applications.',
    price: '$500',
    icon: <GraduationCap className="w-10 h-10 text-primary" />,
    features: ['University Shortlisting', 'SOP/LOR Crafting', 'Complete Application Submission']
  },
  {
    title: 'Full Crafting Service',
    description: 'Expert crafting of all your application documents.',
    price: '$300',
    icon: <PenTool className="w-10 h-10 text-primary" />,
    features: ['Statement of Purpose', 'Letters of Recommendation', 'Resume/CV Building']
  },
  {
    title: 'Review Service',
    description: 'Get your application documents reviewed by experts.',
    price: '$150',
    icon: <Search className="w-10 h-10 text-primary" />,
    features: ['In-depth Feedback', 'Error Correction', 'Improvement Suggestions']
  }
];

const roadmapSteps = [
  { title: 'Explore Services', description: 'Choose the service that fits your needs.', icon: <Search className="w-8 h-8" /> },
  { title: 'Make Payment', description: 'Securely pay via bKash, Nagad, or Rocket.', icon: <CheckCircle className="w-8 h-8" /> },
  { title: 'Apply for Access', description: 'Submit your transaction details to get dashboard access.', icon: <PenTool className="w-8 h-8" /> },
  { title: 'Get Approved', description: 'Our team will verify and approve your access within 24 hours.', icon: <GraduationCap className="w-8 h-8" /> }
];

const testimonials = [
  {
    name: 'Aisha Ahmed',
    university: 'Stanford University',
    quote: 'Gainers Future made my dream of studying abroad a reality. Their guidance was invaluable!',
    avatar: 'https://picsum.photos/100/100?student=1'
  },
  {
    name: 'Ben Carter',
    university: 'University of Oxford',
    quote: 'The review service was a game-changer. They polished my application to perfection.',
    avatar: 'https://picsum.photos/100/100?student=2'
  }
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">Gainers Future</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How It Works</Link>
            <Link href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Testimonials</Link>
          </nav>
          <div className="flex items-center gap-2">
             <Link href="/auth/signin">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/auth/signin">
                <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 lg:py-40 bg-gradient-to-br from-primary/5 to-accent/5">
           <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[1rem_1rem] [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
          <div className="container mx-auto text-center px-4 relative">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight text-balance">
              Unlock Your Global Education Journey
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
              Your comprehensive scholarship platform for Full Application Assistance, Crafting, and Review services to secure your future.
            </p>
            <div className="mt-10 flex justify-center gap-4">
               <Link href="#services">
                <Button size="lg" className="shadow-lg">
                  Explore Services <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Core Services</h2>
              <p className="mt-4 max-w-xl mx-auto text-muted-foreground">We provide tailored services to meet your unique application needs.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card key={service.title} className="flex flex-col rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <CardHeader className="items-center text-center">
                    <div className="p-4 bg-primary/10 rounded-full mb-4">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                     <ul className="space-y-3 text-sm text-muted-foreground">
                        {service.features.map(feature => (
                           <li key={feature} className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500" />
                              <span>{feature}</span>
                           </li>
                        ))}
                     </ul>
                  </CardContent>
                  <CardFooter className="flex flex-col items-center gap-4 pt-6">
                    <p className="text-3xl font-bold text-primary">{service.price}</p>
                     <Link href="/auth/signin" className="w-full">
                        <Button className="w-full">Get Started</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Your Roadmap to Success</h2>
              <p className="mt-4 max-w-xl mx-auto text-muted-foreground">A transparent, step-by-step guide to achieving your goals with us.</p>
            </div>
            <div className="relative">
                 <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
                <div className="grid md:grid-cols-4 gap-8 md:gap-16 relative">
                {roadmapSteps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                    <div className="mb-4 relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md border-4 border-background">
                        {step.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary">Success Stories</h2>
                    <p className="mt-4 max-w-xl mx-auto text-muted-foreground">Hear from students who achieved their dreams with our help.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((testimonial) => (
                    <Card key={testimonial.name} className="p-6 rounded-xl shadow-lg">
                    <CardContent className="p-0">
                        <div className="flex items-center mb-4">
                            <Image src={testimonial.avatar} alt={testimonial.name} width={56} height={56} data-ai-hint="student" className="rounded-full mr-4" />
                            <div>
                                <h4 className="font-bold">{testimonial.name}</h4>
                                <p className="text-sm text-primary font-medium">{testimonial.university}</p>
                            </div>
                        </div>
                        <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-accent fill-accent" />)}
                        </div>
                        <blockquote className="text-muted-foreground italic">"{testimonial.quote}"</blockquote>
                    </CardContent>
                    </Card>
                ))}
                </div>
            </div>
        </section>

      </main>

      {/* Footer */}
       <footer className="bg-primary/90 text-primary-foreground">
        <div className="container mx-auto py-12 px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold">Gainers Future</h3>
              <p className="mt-2 text-sm text-primary-foreground/80">Your trusted partner in global education.</p>
            </div>
            <div>
              <h4 className="font-semibold">Quick Links</h4>
              <ul className="mt-2 space-y-1">
                <li><Link href="#services" className="text-sm hover:underline">Services</Link></li>
                <li><Link href="#how-it-works" className="text-sm hover:underline">How It Works</Link></li>
                <li><Link href="/dashboard" className="text-sm hover:underline">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Contact Us</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@gainersfuture.com</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +1 (555) 123-4567</li>
                <li className="flex items-center gap-2"><MessageSquare className="w-4 h-4" /> WhatsApp</li>
              </ul>
            </div>
             <div>
              <h4 className="font-semibold">Legal</h4>
              <ul className="mt-2 space-y-1">
                <li><Link href="#" className="text-sm hover:underline">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm hover:underline">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/80">
            &copy; {new Date().getFullYear()} Gainers Future. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
