'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  MessageSquare,
  Zap,
  Shield,
  Bot,
  TrendingUp,
  Users,
  ShoppingCart,
  Heart,
  GraduationCap,
  Car,
  Home as HomeIcon,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Clock,
  BarChart3,
  MessageCircle,
  Star,
  CreditCard,
  Brain,
  Gauge,
  Lock,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <CategorySection />
      <WhyChooseSection />
      <IndustrySection />
      <ChatbotSection />
      <IntegrationsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Mochan-D
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors">
              Home
            </a>
            <a href="#product" className="text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors">
              Product
            </a>
            <a href="#industries" className="text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors">
              Industries
            </a>
            <a href="#pricing" className="text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors">
              Pricing
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
              Experience Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden py-4 sm:py-6">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-teal-50/50 to-cyan-50/50" />
      <h1 className='text-9xl text-center font-extralight text-black'>Mochan-D</h1>
      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          
         <h1 className="mb-6 text-sm font-light tracking-tight text-slate-900 sm:text-xl md:text-3xl">
  Deploy.{" "}
  <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-transparent font-semibold">
    Disrupt
  </span>
  .{" "}
  <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-transparent font-semibold">
    Dominate
  </span>
  .
</h1>

          <p className="mx-auto mb-4 max-w-3xl text-lg font-medium text-slate-700 sm:text-xl">
            Experience AI Nirvana. Customer Intimacy At Scale. Growth on Autopilot.
          </p>
          
          {/* Stats Section */}
          <div className="mt-12 mb-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold text-emerald-600">99.9%</div>
              <div className="text-sm text-slate-600 mt-1">Uptime SLA</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold text-emerald-600">&lt;3s</div>
              <div className="text-sm text-slate-600 mt-1">Response Time</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold text-emerald-600">1M+</div>
              <div className="text-sm text-slate-600 mt-1">Daily Requests</div>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-lg px-8 py-6 h-auto">
              Experience Mochan-D
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategorySection() {
  return (
    <section id="product" className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Category Defining Paradigm
          </h2>
          <p className="text-lg text-slate-600 max-w-4xl mx-auto">
            Unparalleled customer intimacy at scale for the entire customer life cycle. A novel category defining approach designed to replace all apps with WhatsApp
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="border-2 hover:border-emerald-500 hover:shadow-2xl transition-all duration-300 group">
            <CardHeader>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg group-hover:scale-110 transition-transform">
                <MessageCircle className="h-7 w-7 text-white" />
              </div>
              <CardTitle className="text-2xl mb-2">Go Appless!</CardTitle>
              <CardDescription className="text-base font-semibold text-slate-700">
                Your app, rendered inside WhatsApp.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                No downloads. No installations. No barriers. Mochan-D delivers powerful AI and app experiences directly through WhatsApp with zero friction, instant deployment, and full device compatibility.
              </p>
              <Button variant="outline" className="w-full group-hover:border-emerald-500 group-hover:text-emerald-600">
                View Demo
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-emerald-500 hover:shadow-2xl transition-all duration-300 group">
            <CardHeader>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg group-hover:scale-110 transition-transform">
                <Heart className="h-7 w-7 text-white" />
              </div>
              <CardTitle className="text-2xl mb-2">Humanize</CardTitle>
              <CardDescription className="text-base font-semibold text-slate-700">
                Ditch canned responses.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Enable zero lag responses grounded in empathy and trust everytime, anytime. Quick setups and infinite flexibility just like your best sales rep.
              </p>
              <Button variant="outline" className="w-full group-hover:border-emerald-500 group-hover:text-emerald-600">
                Experience Now
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-emerald-500 hover:shadow-2xl transition-all duration-300 group">
            <CardHeader>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg group-hover:scale-110 transition-transform">
                <Users className="h-7 w-7 text-white" />
              </div>
              <CardTitle className="text-2xl mb-2">Create Ambassadors</CardTitle>
              <CardDescription className="text-base font-semibold text-slate-700">
                Convert users into loyal ambassadors.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Our trust engine empathizes, recommends, and delivers the perfect solution every time based on intent, emotion, and context.
                <span className="font-semibold text-slate-900"> Pure customer delight</span> in every interaction.
              </p>
              <Button variant="outline" className="w-full group-hover:border-emerald-500 group-hover:text-emerald-600">
                Explore capabilities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Why choose Mochan-D
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Built with cutting-edge technology to deliver unparalleled performance and reliability
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Intelligent</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600">
                Intelligent responses with perfect solutions everytime. Deep thinking powered by agentic systems with an empathetic human touch. Our chatbots understand context, emotions, and intent to deliver personalized, relevant, and accurate responses.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg">
                <Gauge className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Lightning Fast</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600">
                Your customers will never have to wait ever again. Quick response times powered by optimized cloud native infrastructure. Our distributed architecture ensures instant processing with 99.9% uptime.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg">
                <Lock className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Super Secure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600">
                You and your customers are protected.Enterprise-grade encryption with zero-trust architecture. Your data is protected by military-grade security protocols, end-to-end encryption, and compliance with GDPR, SOC 2, and ISO 27001 standards.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function IndustrySection() {
  const industries = [
    { icon: DollarSign, name: 'Finance', description: 'Automated trading, risk analysis, fraud detection', color: 'from-green-500 to-emerald-600' },
    { icon: ShoppingCart, name: 'E-commerce', description: 'Personalized recommendations, inventory management', color: 'from-blue-500 to-cyan-600' },
    { icon: Heart, name: 'Healthcare', description: 'Diagnostic assistance, patient monitoring', color: 'from-red-500 to-pink-600' },
    { icon: GraduationCap, name: 'Education', description: 'Personalized learning, automated grading', color: 'from-amber-500 to-yellow-600' },
    { icon: Car, name: 'Automotive', description: 'Predictive maintenance, autonomous systems', color: 'from-orange-500 to-red-600' },
    { icon: HomeIcon, name: 'Real Estate', description: 'Property valuation, market analysis', color: 'from-teal-500 to-cyan-600' },
  ];

  return (
    <section id="industries" className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Built for every industry
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Our AI solutions adapt to your specific industry needs and challenges
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-emerald-500 cursor-pointer">
                <CardHeader>
                  <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${industry.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{industry.name}</CardTitle>
                  <CardDescription className="text-base">{industry.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Badge variant="outline" className="text-sm py-2 px-4">
            AI-Powered Solutions
          </Badge>
        </div>
      </div>
    </section>
  );
}

function ChatbotSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Intelligent Chatbots
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Transform your business with AI assistants that work around the clock. Boost sales, streamline marketing, and deliver exceptional customer support with intelligent automation that feels human.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="relative overflow-hidden border-2 hover:border-emerald-500 hover:shadow-2xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-bl-full" />
            <CardHeader>
              <Badge className="w-fit mb-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Sales Bot</Badge>
              <CardTitle className="text-2xl mb-2">Revenue Driver</CardTitle>
              <CardDescription className="text-base">
                Your 24/7 virtual sales powerhouse that converts visitors into customers. Delivers personalized experiences and guides prospects through every step of their journey.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>AI-powered product recommendations</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Smart cart recovery automation</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>Instant checkout assistance</span>
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
                Boost Sales
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-2 hover:border-blue-500 hover:shadow-2xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-bl-full" />
            <CardHeader>
              <Badge className="w-fit mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">Marketing Bot</Badge>
              <CardTitle className="text-2xl mb-2">Engagement Engine</CardTitle>
              <CardDescription className="text-base">
                Amplify your brand reach with hyperpersonalized campaigns. Delivers the right message to the right audience at the perfect moment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Multi-channel campaign orchestration</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Dynamic offer & discount delivery</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Behavioral engagement triggers</span>
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                Drive Engagement
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-2 hover:border-orange-500 hover:shadow-2xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-bl-full" />
            <CardHeader>
              <Badge className="w-fit mb-4 bg-orange-100 text-orange-700 hover:bg-orange-100">Support Bot</Badge>
              <CardTitle className="text-2xl mb-2">Care Assistant</CardTitle>
              <CardDescription className="text-base">
                Deliver exceptional customer experiences with instant, intelligent support. Resolves issues quickly while knowing exactly when to involve your team.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Instant FAQ resolution & guidance</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Smart ticket routing & prioritization</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Seamless human agent handoffs</span>
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                Enhance Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function IntegrationsSection() {
  const paymentTools = [
    { name: 'HubSpot', description: 'Complete CRM integration', logo: '🔶' },
    { name: 'Razorpay', description: 'Enterprise payment solutions', logo: '💳' },
    { name: 'Shopify', description: 'E-commerce automation', logo: '🛍️' },
    { name: 'Salesforce', description: 'Enterprise CRM solution', logo: '☁️' },
    { name: 'Custom APIs', description: 'Any database or system', logo: '🔌' },
  ];

  const messagingPlatforms = [
    { name: 'WhatsApp Business API', description: 'Official WhatsApp integration with blue tick verification', logo: '💬' },
    { name: 'Facebook Messenger', description: 'Automated customer support and marketing', logo: '📱' },
    { name: 'Instagram', description: 'Automated Instagram messaging and DMs', logo: '📸' },
    { name: 'Telegram', description: 'Social commerce and customer engagement', logo: '✈️' },
  ];

  return (
    <section id="integrations" className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Seamless integrations
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Connect with your favorite tools and platforms. Our AI works where you work.
          </p>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Payment Gateways & Business Tools</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {paymentTools.map((tool, index) => (
                <Card key={index} className="border-2 hover:border-emerald-500 hover:shadow-lg transition-all duration-300">
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <div className="text-5xl mb-4">{tool.logo}</div>
                    <h4 className="font-bold text-lg mb-2">{tool.name}</h4>
                    <p className="text-sm text-slate-600">{tool.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Messaging Platforms</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {messagingPlatforms.map((platform, index) => (
                <Card key={index} className="border-2 hover:border-emerald-500 hover:shadow-lg transition-all duration-300">
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <div className="text-5xl mb-4">{platform.logo}</div>
                    <h4 className="font-bold text-lg mb-2">{platform.name}</h4>
                    <p className="text-sm text-slate-600">{platform.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Badge variant="outline" className="text-sm py-2 px-4">
                Support coming for: Snapchat, Line, WeChat, Viber
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Transparent pricing
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Choose the perfect plan for your needs. Scale effortlessly as you grow.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          <Card className="border-2 hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl">Base Tier</CardTitle>
              <CardDescription className="text-base">Perfect for small teams</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">₹ 999</span>
                <span className="text-slate-600">/month</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Reach unlimited customers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Daily AI based hot leads</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Standard Responses</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Email support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Daily AI powered message creation</span>
                </li>
              </ul>
              <Button className="w-full" variant="outline">
                Win Now
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-emerald-500 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0">
              <Badge className="rounded-bl-lg rounded-tr-lg bg-emerald-600">Most Popular</Badge>
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">Add Ons</CardTitle>
              <CardDescription className="text-base">For growing businesses</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">On Demand</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">WABA and blue tick authentication</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Schedule and route leads automatically</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Priority support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Integrate with your sales platforms</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Human Respones</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Use your data in responses</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Expand to social networks</span>
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600">
                Build Your Plan
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl">Enterprise</CardTitle>
              <CardDescription className="text-base">Tailored for enterprises</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">Custom</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">10K+ users everyday?</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Custom fine tuned models</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">24/7 dedicated support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">On-premise deployment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">Speech and vision capabilities</span>
                </li>
              </ul>
              <Button className="w-full" variant="outline">
                Contact Sales
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/10" />
      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Ready to transform your business?
          </h2>
          <p className="text-xl mb-12 text-emerald-50 max-w-3xl mx-auto">
            Get in touch with our experts to discover how Mochan-D can 5X your ROI from day one
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-emerald-50 text-lg px-8 py-6 h-auto">
              <MessageSquare className="mr-2 h-5 w-5" />
              Chat with our Sales Bot
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-gray-600 hover:bg-white/10 text-lg px-8 py-6 h-auto">
              <Clock className="mr-2 h-5 w-5" />
              Schedule a Demo
            </Button>
          </div>

          <div className="mt-20">
            <h3 className="text-3xl font-bold mb-12">Why businesses choose us</h3>
            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-2">5X ROI from Day 1</h4>
                <p className="text-emerald-50">
                  Our clients see immediate returns through automated customer service, lead generation, and streamlined operations.
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-2">RAG & RAT Technology</h4>
                <p className="text-emerald-50">
                  Advanced Retrieval Augmented Generation and Retrieval Augmented Thoughts for contextually aware AI responses.
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <MessageCircle className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-2">Multi-Platform Support</h4>
                <p className="text-emerald-50">
                  WhatsApp, Facebook Messenger, Instagram, Snapchat, Line, WeChat, and more - all from one dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 text-center">
          <p className="text-white/80 text-lg font-medium">
            Join and transform your business with Mochan-D
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Mochan-D</span>
            </div>
            <p className="text-sm text-slate-400">
              Deploy. Disrupt. Dominate. Experience AI Nirvana with customer intimacy at scale.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-emerald-400 transition-colors">Features</a></li>
              <li><a href="#industries" className="hover:text-emerald-400 transition-colors">Industries</a></li>
              <li><a href="#integrations" className="hover:text-emerald-400 transition-colors">Integrations</a></li>
              <li><a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; 2026 Mochan-D. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}