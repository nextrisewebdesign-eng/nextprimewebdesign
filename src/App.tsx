import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Shield, 
  Magnet, 
  Code, 
  MessageSquare, 
  Target, 
  TrendingUp, 
  Star, 
  CheckCircle2, 
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { 
  BRANDS, 
  PAIN_POINTS, 
  STATS, 
  FEATURES, 
  PROCESS_STEPS, 
  TESTIMONIALS, 
  SERVICES, 
  FAQS 
} from './data/websiteData';
import Navigation from './components/Navigation';
import ScrollReveal from './components/ScrollReveal';
import Counter from './components/Counter';
import FAQAccordion from './components/FAQAccordion';
import ConsultationModal from './components/ConsultationModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor Scroll Progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor Cursor Glow (Desktop Only)
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) {
      const glow = document.getElementById('cursor-glow');
      const handleMouseMove = (e: MouseEvent) => {
        if (glow) {
          glow.style.left = `${e.clientX}px`;
          glow.style.top = `${e.clientY}px`;
        }
      };
      document.addEventListener('mousemove', handleMouseMove);
      return () => document.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const handleOpenConsultation = () => {
    setIsModalOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsModalOpen(false);
  };

  const handleLearnMoreScroll = (e: React.MouseEvent) => {
    e.preventDefault();
    const problemSec = document.getElementById('problem');
    if (problemSec) {
      const offset = problemSec.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-secondary selection:bg-blue-primary/45 selection:text-white overflow-hidden pb-0">
      
      {/* Scroll Progress Bar */}
      <div id="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Desktop Background Hover Aura */}
      <div id="cursor-glow" className="hidden lg:block opacity-75" />

      {/* FIXED NAV */}
      <Navigation onOpenConsultation={handleOpenConsultation} />

      {/* SECTION 1: HERO */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center pt-28 pb-20 grid-bg-overlay overflow-hidden"
      >
        {/* Radial Ambient Orbs of Blue Light */}
        <div className="absolute top-[10%] right-[5%] w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-blue-primary/10 blur-[90px] sm:blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[5%] left-[5%] w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] rounded-full bg-[#1A6BFF]/5 blur-[70px] sm:blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10 flex flex-col items-center">
          
          <ScrollReveal delay={100} className="inline-flex items-center gap-1.5 px-3 py-1 border border-blue-border bg-blue-subtle/40 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-primary" />
            <span className="font-heading text-[11px] font-bold tracking-[3px] uppercase text-blue-bright">
              ◆ WEB DESIGN AGENCY
            </span>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <h1 className="font-heading font-extrabold text-[38px] sm:text-[54px] lg:text-[76px] leading-[1.1] text-white tracking-[-1.5px] sm:tracking-[-2.5px] max-w-4xl mx-auto">
              Websites That <span className="gradient-text-blue">Convert</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <h2 className="font-heading font-bold text-[20px] sm:text-[28px] lg:text-[34px] text-text-blue tracking-tight mt-4 uppercase">
              TURN YOUR BUSINESS INTO A <span className="text-white font-extrabold underline decoration-blue-primary decoration-3">BOOKING MACHINE</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={400} className="max-w-2xl mx-auto">
            <p className="text-text-secondary text-[16px] sm:text-[19px] leading-relaxed mt-6">
              We design high-converting websites for serious businesses that want more clients, more trust, and real growth — without tech headaches or guesswork.
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={550} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full mt-10">
            <button
              onClick={handleOpenConsultation}
              className="w-full sm:w-auto px-8 py-4.5 font-heading font-bold text-[16px] text-white rounded-lg bg-gradient-to-r from-blue-primary to-[#0D4ED8] hover:from-blue-bright hover:to-blue-primary shadow-[0_4px_20px_rgba(26,107,255,0.4)] animate-glow-pulse hover:animate-none transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex items-center justify-center gap-2.5"
            >
              GET MY WEBSITE BUILT <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#problem"
              onClick={handleLearnMoreScroll}
              className="group py-3 px-6 text-text-primary hover:text-text-blue font-heading font-semibold text-sm transition-colors text-center cursor-pointer flex items-center gap-1.5"
            >
              Free strategy call • No pressure
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </ScrollReveal>

          {/* Lead Trust badges ribbon inline list */}
          <ScrollReveal delay={700} className="mt-16 w-full pt-8 border-t border-border-subtle max-w-3xl">
            <p className="text-text-muted text-[11px] uppercase tracking-[3px] font-bold mb-4 font-heading">
              Trusted by leading brands
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {['Serena Hotels', 'Peach Cars', 'Absa', 'VMX Fitness', 'Food4Education'].map((badge) => (
                <span 
                  key={badge} 
                  className="px-4 py-2 border border-border-card bg-bg-card text-text-secondary font-heading font-semibold text-xs rounded-full shadow-sm hover:border-blue-primary/30 transition-colors"
                >
                  {badge}
                </span>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 2: PROBLEM / PAIN SECTION */}
      <section id="problem" className="relative py-24 sm:py-32 bg-bg-secondary overflow-hidden">
        
        {/* Subtle decorative section line overlay divider */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border-subtle to-transparent" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center md:text-left mb-16">
            <span className="font-heading text-xs font-bold tracking-[3px] uppercase text-red-400">
              ● THE PROBLEM
            </span>
            <h2 className="font-heading font-extrabold text-[32px] sm:text-[46px] lg:text-[54px] text-white leading-[1.1] mt-3 tracking-tight">
              NO WEBSITE =<br />
              <span className="gradient-text-blue uppercase">LOST CLIENTS</span> YOU'LL NEVER EVEN KNOW ABOUT
            </h2>
            <p className="text-text-secondary text-base sm:text-lg max-w-xl mt-4 leading-relaxed">
              Right now, potential clients are searching for solutions like yours. If your digital presence is non-existent or outdated, you're effectively invisible to them.
            </p>
          </div>

          {/* Pain points cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAIN_POINTS.map((point) => (
              <ScrollReveal key={point.id} delay={point.id * 100}>
                <div className="bg-bg-card border border-border-card rounded-xl p-6 relative card-hover-effect flex items-start gap-4">
                  {/* Warning Left Red bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-red-500/50 rounded-l-md" />
                  <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 border border-red-500/20 text-red-400">
                    <AlertTriangle className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-white">
                      {point.text}
                    </h3>
                    <p className="text-text-muted text-xs mt-1.5 leading-relaxed">
                      High-ticket clients instantly research your brand. If you look amateur online, they move directly to modern competitors.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bold italic warning banner */}
          <ScrollReveal delay={300} className="mt-10">
            <div className="bg-gradient-to-r from-red-500/5 to-red-500/10 border border-red-500/15 rounded-xl p-6 text-center">
              <p className="text-red-400 font-heading font-semibold text-[15px] sm:text-base italic leading-relaxed">
                "Your competitors are winning your clients by default just because they showed up."
              </p>
            </div>
          </ScrollReveal>

          {/* Stats Row Counters (reactive count-up) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-16 pt-12 border-t border-border-subtle/50 text-center">
            {STATS.map((stat) => (
              <ScrollReveal key={stat.id} delay={stat.id * 150} className="flex flex-col items-center">
                <div className="text-[60px] sm:text-[80px] lg:text-[96px] font-heading font-extrabold text-blue-bright leading-none tracking-tight">
                  <Counter value={stat.value} suffix="%" />
                </div>
                <p className="text-white font-heading font-semibold text-sm uppercase tracking-wider mt-2.5 max-w-xs leading-relaxed">
                  {stat.text}
                </p>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom Bold warning label box */}
          <ScrollReveal delay={400} className="mt-16 text-center border-t border-border-subtle/30 pt-8">
            <h4 className="font-heading font-bold text-xs uppercase tracking-[3px] text-red-400 mb-2">
              THE COST OF INACTION
            </h4>
            <p className="text-text-secondary text-sm max-w-xl mx-auto leading-relaxed">
              Every day you delay is a day you're handing potential revenue directly to your most aggressive competitors.
            </p>
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 3: SOLUTION / VALUE PROPOSITION */}
      <section id="services" className="relative py-24 sm:py-32 bg-bg-primary overflow-hidden">
        
        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center mb-16">
            <span className="font-heading text-xs font-bold tracking-[3px] uppercase text-blue-primary">
              ● THE SOLUTION
            </span>
            <h2 className="font-heading font-extrabold text-[32px] sm:text-[46px] lg:text-[54px] text-white leading-[1.1] mt-3 tracking-tight">
              WE BUILD WEBSITES THAT<br />
              <span className="gradient-text-blue uppercase">BRING YOU CLIENTS</span>
            </h2>
            <p className="text-text-secondary text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
              This isn't just about professional design. It's about engineering a system that works while you sleep.
            </p>
          </div>

          {/* 3 Core Value Proposition Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, idx) => {
              // Icon selector mapping
              const renderIcon = (name: string) => {
                switch(name) {
                  case 'clock': return <Clock className="w-8 h-8 text-blue-bright" />;
                  case 'shield': return <Shield className="w-8 h-8 text-blue-bright" />;
                  case 'magnet': return <Magnet className="w-8 h-8 text-blue-bright" />;
                  default: return <Clock className="w-8 h-8 text-blue-bright" />;
                }
              };

              return (
                <ScrollReveal key={feature.id} delay={idx * 150}>
                  <div className="bg-bg-card border border-border-card rounded-2xl p-8 relative card-hover-effect h-full flex flex-col justify-between">
                    <div>
                      {/* Icon aura container */}
                      <div className="w-14 h-14 rounded-xl bg-blue-subtle/50 border border-blue-border/30 flex items-center justify-center mb-6">
                        {renderIcon(feature.iconName)}
                      </div>
                      <h3 className="font-heading font-extrabold text-lg text-white mb-3 tracking-wide">
                        {feature.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {feature.body}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-border-subtle/50">
                      <span className="text-[11px] font-heading font-bold text-blue-bright uppercase tracking-wider flex items-center gap-1.5">
                        High Conversion <span className="text-white/40">●</span> Live Integration
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Conversion Button underneath */}
          <ScrollReveal delay={400} className="mt-16 text-center">
            <button
              onClick={handleOpenConsultation}
              className="px-8 py-4.5 font-heading font-bold text-base text-white rounded-lg bg-gradient-to-r from-blue-primary to-[#0D4ED8] hover:from-blue-bright hover:to-blue-primary shadow-[0_4px_20px_rgba(26,107,255,0.4)] animate-glow-pulse hover:animate-none transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            >
              BUILD MY WEBSITE THE RIGHT WAY →
            </button>
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 4: PROCESS */}
      <section id="process" className="relative py-24 sm:py-32 bg-bg-secondary overflow-hidden">
        
        {/* Border divider Top Overlay */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border-subtle to-transparent" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center mb-16">
            <span className="font-heading text-xs font-bold tracking-[3px] uppercase text-blue-primary">
              ● HOW IT WORKS
            </span>
            <h2 className="font-heading font-extrabold text-[32px] sm:text-[46px] text-white mt-3 leading-tight tracking-tight">
              A SIMPLE, PROVEN PROCESS
            </h2>
            <p className="text-text-secondary text-base sm:text-lg mt-2 font-heading font-medium tracking-wide">
              No fluff. No delays. Just progress.
            </p>
          </div>

          {/* Sequential Timeline process - Horizontal on desktop, vertical on mobile */}
          <div className="relative">
            {/* Dashed background connecting line - Desktop Only */}
            <div className="hidden md:block absolute top-1/4 left-[10%] right-[10%] h-[1px] border-t-2 border-dashed border-blue-border/40 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {PROCESS_STEPS.map((step, idx) => (
                <ScrollReveal key={step.id} delay={idx * 150}>
                  <div className="bg-bg-card/40 border border-border-card/50 rounded-2xl p-8 relative hover:border-blue-primary/30 transition-colors h-full">
                    {/* Floating Step Number Badge */}
                    <div className="font-heading font-black text-6xl text-transparent bg-clip-text bg-gradient-to-r from-blue-primary to-blue-subtle opacity-75 mb-4 leading-none">
                      {step.id}
                    </div>

                    <h3 className="font-heading font-bold text-base text-white tracking-wider uppercase mb-3">
                      {step.title}
                    </h3>

                    <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Optimized timeline label footer */}
          <ScrollReveal delay={400} className="mt-12 max-w-3xl mx-auto">
            <div className="border border-blue-border bg-blue-subtle/15 rounded-xl p-5 border-l-[4px] border-l-blue-primary">
              <p className="text-sm text-text-primary leading-relaxed text-center font-medium font-sans">
                ⚡ Each step is optimized to move you from initial contact to a live, lead-generating asset in as little as 4 weeks.
              </p>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 5: TESTIMONIALS */}
      <section id="testimonials" className="relative py-24 sm:py-32 bg-bg-primary overflow-hidden">
        
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center mb-16">
            <span className="font-heading text-xs font-bold tracking-[3px] uppercase text-blue-bright">
              ● WHAT CLIENTS SAY
            </span>
            <h2 className="font-heading font-extrabold text-[32px] sm:text-[46px] lg:text-[54px] text-white leading-tight mt-3">
              Real Results From<br />
              <span className="gradient-text-blue">Real Businesses</span>
            </h2>
          </div>

          {/* Grid Layout containing test cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {TESTIMONIALS.map((col, cIdx) => (
              <ScrollReveal key={col.id} delay={cIdx * 100} className="flex flex-col">
                <div className={`bg-bg-card border rounded-2xl p-6 flex flex-col justify-between h-full hover:border-blue-primary/30 transition-all ${
                  col.id === 't5' || col.id === 't6' ? 'border-blue-primary/40 shadow-xl' : 'border-border-card'
                }`}>
                  
                  <div>
                    {/* Stars ratings */}
                    <div className="flex items-center gap-1 text-[#FFB800] mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <p className="text-text-secondary text-[14px] leading-relaxed italic relative mb-6">
                      "{col.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-border-subtle/50 mt-auto">
                    {/* Stylized custom initials avatar per card */}
                    <div className={`avatar ${col.avatarClass} flex-shrink-0 w-11 h-11`}>
                      {col.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-[13px] text-white">
                        {col.author}
                      </h4>
                      <p className="text-text-muted text-[11px] font-sans font-medium mt-0.5">
                        {col.role}
                      </p>
                    </div>
                  </div>

                </div>
              </ScrollReveal>
            ))}

          </div>

          <ScrollReveal delay={450} className="mt-16 text-center">
            <button
              onClick={handleOpenConsultation}
              className="px-8 py-4.5 font-heading font-bold text-base text-white rounded-lg bg-gradient-to-r from-blue-primary to-[#0D4ED8] hover:from-blue-bright hover:to-blue-primary shadow-[0_4px_20px_rgba(26,107,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            >
              I WANT RESULTS LIKE THIS →
            </button>
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 6: TRUSTED BY (INFINITY MARQUEE) */}
      <section className="relative py-16 bg-bg-secondary overflow-hidden border-y border-border-subtle/30">
        
        <div className="max-w-7xl mx-auto px-6 text-center mb-8 relative z-10">
          <span className="font-heading text-xs font-bold tracking-[3px] uppercase text-text-muted">
            TRUSTED BY LEADING BRANDS
          </span>
        </div>

        {/* Outer scrolling slot with fade masks */}
        <div className="marquee-container py-3">
          <div className="marquee-track">
            {/* Duplicated arrays of pills to allow perfect gap loops */}
            {[...BRANDS, ...BRANDS].map((brand, bIdx) => (
              <span 
                key={`${brand}-${bIdx}`}
                className="px-6 py-3 border border-border-card bg-bg-card text-white font-heading font-semibold text-xs sm:text-sm tracking-wide rounded-full shadow-md flex-shrink-0"
              >
                ◆ {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SERVICES / WHAT'S INCLUDED */}
      <section className="relative py-24 sm:py-32 bg-bg-primary overflow-hidden">
        
        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center mb-16">
            <span className="font-heading text-xs font-bold tracking-[3px] uppercase text-blue-bright">
              ● WHAT YOU GET
            </span>
            <h2 className="font-heading font-extrabold text-[32px] sm:text-[46px] text-white tracking-tight mt-3">
              EVERYTHING YOU NEED TO WIN CLIENTS ONLINE
            </h2>
            <p className="text-text-secondary text-sm max-w-lg mx-auto leading-relaxed mt-3">
              Get an end-to-end engineered client machine. We craft the coding, marketing copies, and structural strategies for high-conversion.
            </p>
          </div>

          {/* Cards grid block layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((serv, idx) => {
              const renderSvgIcon = (icon: string) => {
                switch(icon) {
                  case 'code': return <Code className="w-6 h-6 text-blue-primary" />;
                  case 'message': return <MessageSquare className="w-6 h-6 text-blue-primary" />;
                  case 'strategy': return <Target className="w-6 h-6 text-blue-primary" />;
                  case 'growth': return <TrendingUp className="w-6 h-6 text-blue-primary" />;
                  default: return <Code className="w-6 h-6 text-blue-primary" />;
                }
              };

              return (
                <ScrollReveal key={serv.id} delay={idx * 150}>
                  <div className="bg-bg-card border border-border-card rounded-2xl p-8 relative hover:border-blue-primary/25 card-hover-effect flex items-start gap-5">
                    <div className="w-12 h-12 rounded-lg bg-blue-subtle border border-blue-border/40 flex items-center justify-center flex-shrink-0">
                      {renderSvgIcon(serv.iconName)}
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-base text-white tracking-wide">
                        {serv.title}
                      </h3>
                      <p className="text-text-secondary text-sm mt-2 leading-relaxed">
                        {serv.body}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 8: OBJECTIONS / FAQ */}
      <section id="faq" className="relative py-24 sm:py-32 bg-bg-secondary overflow-hidden">
        
        {/* Top dividing outline gradient */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border-subtle to-transparent" />

        <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center mb-16">
            <span className="font-heading text-xs font-bold tracking-[3px] uppercase text-blue-primary">
              ● "IS THIS WORTH IT?"
            </span>
            <h2 className="font-heading font-extrabold text-[32px] sm:text-[46px] text-white leading-tight mt-3">
              Objection Crusher
            </h2>
            <p className="text-text-secondary text-sm sm:text-base mt-2 font-medium">
              Common questions, answered honestly.
            </p>
          </div>

          {/* Responsive lists of FAQ Accordions */}
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <ScrollReveal key={faq.id} delay={faq.id * 100}>
                <FAQAccordion faq={faq} />
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 9: FINAL CTA / HERO REPEAT */}
      <section className="relative py-28 sm:py-36 bg-bg-primary overflow-hidden">
        
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
          
          {/* Main rich CTA card with gradient background and noise texture */}
          <ScrollReveal delay={150}>
            <div className="relative bg-gradient-to-r from-[#071EB4] via-blue-primary to-[#071EB4] rounded-2xl sm:rounded-3xl p-8 sm:p-16 text-center shadow-2xl overflow-hidden border border-blue-bright/35">
              
              {/* Internal low opacity SVG Grid layer */}
              <div className="absolute inset-0 grid-bg-overlay opacity-15 pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center">
                
                <span className="font-heading text-xs font-bold tracking-[4px] uppercase text-white/90 bg-white/10 px-4 py-1 rounded-full mb-6 max-w-max">
                  LIMITED SPOTS AVAILABLE
                </span>

                <h2 className="font-heading font-black text-[30px] sm:text-[46px] lg:text-[58px] text-white leading-[1.1] max-w-3xl uppercase tracking-tight">
                  YOUR FUTURE CLIENTS ARE ALREADY LOOKING FOR YOU
                </h2>

                <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-xl mx-auto mt-6 leading-relaxed font-medium">
                  The only question is whether they'll find you — or your competitors. Stop leaving money on the table and start booking more business.
                </p>

                {/* Styled white background bold text CTA button */}
                <button
                  onClick={handleOpenConsultation}
                  className="mt-10 px-8 py-[18px] bg-white text-[#060A18] font-heading font-bold text-base rounded-lg shadow-xl cursor-pointer hover:shadow-2xl hover:scale-105 active:scale-100 transition-all duration-300"
                >
                  BOOK MY FREE STRATEGY CALL →
                </button>

                {/* Sub-text check badges */}
                <div className="flex flex-wrap items-center justify-center gap-6 mt-8 p-1">
                  {['NO OBLIGATION', 'HONEST ADVICE', 'CLEAR NEXT STEPS'].map((badge) => (
                    <span 
                      key={badge} 
                      className="font-heading font-bold text-[11px] text-white/90 tracking-widest uppercase flex items-center gap-1.5"
                    >
                      <span className="text-white">●</span> {badge}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 10: FOOTER */}
      <footer id="contact" className="relative bg-[#040712] pt-20 pb-16 border-t border-border-subtle overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 mb-12 border-b border-border-subtle">
            
            {/* Column 1: Brand details */}
            <div className="flex flex-col gap-4">
              <a 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-2 group max-w-max"
              >
                <span className="w-2.5 h-2.5 bg-blue-primary rotate-45 transform" />
                <span className="font-heading font-extrabold text-lg text-white select-none">
                  NextPrime<span className="text-text-blue font-semibold">WebDesign</span>
                </span>
              </a>
              <p className="text-text-secondary text-sm max-w-xs mt-2 leading-relaxed">
                We design high-converting, premium websites for serious businesses. Engineering client generation assets.
              </p>
              <p className="text-text-muted text-[11px] mt-4 font-sans uppercase tracking-wider">
                © {new Date().getFullYear()} NextPrime Web Design Agency. All rights reserved.
              </p>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h4 className="font-heading font-bold text-xs uppercase tracking-[2px] text-white mb-6">
                NAVIGATION
              </h4>
              <nav className="flex flex-col gap-3.5">
                <a 
                  href="#hero" 
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-text-secondary hover:text-white text-sm transition-colors cursor-pointer max-w-max"
                >
                  Work Home
                </a>
                <a 
                  href="#problem" 
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('problem');
                    if (el) window.scrollTo({ top: el.offsetTop - 85, behavior: 'smooth' });
                  }}
                  className="text-text-secondary hover:text-white text-sm transition-colors cursor-pointer max-w-max"
                >
                  The Problem
                </a>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('services');
                    if (el) window.scrollTo({ top: el.offsetTop - 85, behavior: 'smooth' });
                  }}
                  className="text-text-secondary hover:text-white text-sm transition-colors cursor-pointer max-w-max"
                >
                  Services
                </a>
                <a 
                  href="#process" 
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('process');
                    if (el) window.scrollTo({ top: el.offsetTop - 85, behavior: 'smooth' });
                  }}
                  className="text-text-secondary hover:text-white text-sm transition-colors cursor-pointer max-w-max"
                >
                  Process Timeline
                </a>
              </nav>
            </div>

            {/* Column 3: Contact details CTA */}
            <div>
              <h4 className="font-heading font-bold text-xs uppercase tracking-[2px] text-white mb-6">
                READY TO GROW?
              </h4>
              <p className="text-text-secondary text-sm mb-4 max-w-xs leading-relaxed">
                Coordinate a direct review slots with our consultants online, free of charge.
              </p>
              <button
                onClick={handleOpenConsultation}
                className="px-5 py-2.5 font-heading font-semibold text-xs rounded-md bg-gradient-to-r from-blue-primary to-[#0D4ED8] hover:from-blue-bright hover:to-blue-primary text-white shadow-md transition-all cursor-pointer"
              >
                GET STARTED →
              </button>
            </div>

          </div>

          {/* Row 2: coordinates bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <a href="#testimonials" className="text-text-muted hover:text-white text-xs transition-colors">Testimonial Records</a>
              <span className="text-border-subtle text-xs">|</span>
              <a href="#faq" className="text-text-muted hover:text-white text-xs transition-colors">Objection FAQs</a>
            </div>
            <div className="text-text-muted text-xs">
              Privacy Policy &nbsp; &nbsp; | &nbsp; &nbsp; Terms of Service
            </div>
          </div>

        </div>
      </footer>

      {/* Interactive Consultation / Strategy Reservation Form Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={handleCloseConsultation} />

    </div>
  );
}
