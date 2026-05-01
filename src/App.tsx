/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MessageCircle, 
  Clock, 
  Wallet, 
  Utensils, 
  Star, 
  CheckCircle2, 
  Users, 
  ChevronDown, 
  ChevronUp,
  Package,
  Award,
  Zap,
  Phone,
  Flame,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const SectionTitle = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-3xl md:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-slate-900'}`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`text-lg px-4 max-w-2xl mx-auto ${light ? 'text-orange-100' : 'text-slate-600'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-orange-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-5 text-left focus:outline-none"
      >
        <span className="font-semibold text-slate-800 pr-4">{question}</span>
        {isOpen ? <ChevronUp className="text-primary shrink-0" /> : <ChevronDown className="text-primary shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CTAButton = ({ 
  children, 
  variant = 'primary', 
  className = '',
  icon: Icon
}: { 
  children: React.ReactNode, 
  variant?: 'primary' | 'secondary' | 'outline', 
  className?: string,
  icon?: any
}) => {
  const variants = {
    primary: 'bg-primary hover:bg-primary-dark text-white shadow-orange-200',
    secondary: 'bg-secondary hover:bg-red-700 text-white shadow-red-200',
    outline: 'border-2 border-primary text-primary hover:bg-orange-50 shadow-sm'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </motion.button>
  );
};

// --- Main Application ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-orange-200 selection:text-orange-900">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-32 overflow-hidden bg-gradient-to-br from-amber-50 to-orange-100">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-secondary rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block px-4 py-1.5 mb-6 rounded-full bg-orange-200 text-primary-dark font-bold text-sm uppercase tracking-wider"
              >
                🔥 The Best Homemade Chicken Pastil style in Town
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6"
              >
                Ulam na Problem? <br />
                <span className="text-secondary">Papa Josh</span> is the Solution!
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl"
              >
                Tikman ang authentikong sarap ng chicken flakes. Ready-to-eat, affordable, at siguradong mapapa-extra rice ka! Para sa mga busy, nagtitipid, pero gustong kumain ng masarap.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              >
                <CTAButton icon={ShoppingBag}>Order Now</CTAButton>
                <CTAButton variant="outline" icon={MessageCircle}>Message Us</CTAButton>
              </motion.div>
              
              <div className="mt-12 flex items-center justify-center md:justify-start gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-orange-200 overflow-hidden flex items-center justify-center">
                      <Users size={18} className="text-orange-500" />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-medium text-slate-600">
                  <span className="text-secondary font-bold">500+</span> Happy Customers this month
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, x: 50, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                <div className="relative aspect-square max-w-[500px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-orange-100 flex items-center justify-center">
                   {/* Image Placeholder */}
                   <div className="text-center p-8">
                     <Utensils size={100} className="mx-auto text-primary mb-4 opacity-50" />
                     <p className="text-primary-dark font-bold text-xl uppercase italic">Visual: Appetizing close-up of Papa Josh Chicken Flakes on steaming hot rice</p>
                   </div>
                </div>
                
                {/* Floating Badges */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-6 -right-6 md:right-0 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
                >
                  <div className="bg-yellow-400 p-2 rounded-full text-white"><Flame size={24} /></div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Bestseller</div>
                    <div className="font-bold text-slate-800">Spicy Flavor</div>
                  </div>
                </motion.div>
                
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 md:left-0 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
                >
                  <div className="bg-green-500 p-2 rounded-full text-white"><CheckCircle2 size={24} /></div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Budget Friendly</div>
                    <div className="font-bold text-slate-800">Priced for Students</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM → SOLUTION SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Huwag hayaang maging boring ang meal time mo dahil lang sa pagmamadali or budget constraints.">
            Bakit Papa Josh?
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                { prob: "Mahal ang pagkain sa labas?", sol: "Affordable meal that tastes premium." },
                { prob: "Walang time magluto?", sol: "Open the jar, and it's ready-to-eat!" },
                { prob: "Boring ang ulam?", sol: "Intense flavor boost for your rice or pandesal." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-6 rounded-2xl bg-orange-50 border border-orange-100 hover:shadow-md transition-shadow"
                >
                  <div className="bg-secondary/10 p-3 rounded-full h-fit text-secondary"><Zap size={24} /></div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1 line-through opacity-50">{item.prob}</h3>
                    <p className="text-primary-dark font-bold text-lg">Papa Josh: {item.sol}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="relative h-[400px] rounded-3xl bg-slate-100 overflow-hidden shadow-inner flex items-center justify-center p-12 text-center text-slate-400 border-2 border-dashed border-slate-200">
               <p className="text-lg italic font-medium">Visual: Split screen - Busy student studying with a boring meal vs. Happy student enjoying Papa Josh Chicken Flakes</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT SHOWCASE */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Pili na ng paboritong flavor at size!">
            Our Signature Flakes
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Original Classic", desc: "The authentic Pinoy taste. Savory, salty, and perfect.", color: "bg-primary", icon: Utensils },
              { name: "Spicy Blast", desc: "May kagat na anghang! Perfect for spice lovers.", color: "bg-secondary", icon: Flame },
              { name: "Garlic Infused", desc: "Loaded with roasted garlic goodness.", color: "bg-amber-600", icon: Package }
            ].map((variant, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition-all duration-300 border border-orange-100"
              >
                <div className={`${variant.color} h-48 flex items-center justify-center text-white p-8 relative overflow-hidden text-center`}>
                  <variant.icon size={80} className="opacity-20 absolute -right-4 -bottom-4 rotate-12" />
                  <p className="font-bold uppercase tracking-widest text-lg">Product Image Placeholder</p>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-slate-800">{variant.name}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {variant.desc}
                  </p>
                  <ul className="space-y-2 mb-8">
                    <li className="flex items-center gap-2 text-sm text-slate-500 font-medium"><CheckCircle2 size={16} className="text-green-500" /> 6 Months Shelf Life</li>
                    <li className="flex items-center gap-2 text-sm text-slate-500 font-medium"><CheckCircle2 size={16} className="text-green-500" /> No Preservatives</li>
                    <li className="flex items-center gap-2 text-sm text-slate-500 font-medium"><CheckCircle2 size={16} className="text-green-500" /> 100% Quality Chicken</li>
                  </ul>
                  <button className="w-full py-3 rounded-xl border-2 border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-colors">See Sizes</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionTitle light subtitle="Hindi lang basta ulam, katuwang mo sa araw-araw na sipag.">
            Bakit mo ito magugustuhan?
          </SectionTitle>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Clock, title: "Saves Time", text: "5 minutes preparation? No need! Buksan at ihain agad." },
              { icon: Wallet, title: "Budget-Friendly", text: "Mas mura sa karinderya o fast food. Sulit na sulit!" },
              { icon: Utensils, title: "Versatile", text: "Sa kanin, tinapay, pansit, o pika-pika, panalong ulam." },
              { icon: Package, title: "Travel Ready", text: "Lightweight and spill-proof. Perfect for baon or travel." }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 text-center"
              >
                <div className="bg-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                  <benefit.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SOCIAL PROOF */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Libo-libo nang nasiyahan. Huwag magpahuli!">
            Real Feedback, Real Sarap
          </SectionTitle>
          
          <div className="flex overflow-x-auto pb-8 gap-6 no-scrollbar snap-x">
            {[
              { name: "Jessica R.", role: "Nursing Student", text: "Sobrang life saver! Lalo na pag busy sa duties, ito lang sapat na with kanin. Ang sarap ng spicy variant!", rating: 5 },
              { name: "John Mark", role: "BPO Professional", text: "Dati laging fast food, ngayon Papa Josh na. Nakatipid na ako, busog pa. Hindi tinipid sa flakes!", rating: 5 },
              { name: "Michelle D.", role: "Mom of two", text: "Paborito ng mga bata yung Original flavor. Very convenient tuwing umaga pag naghahanda ng baon.", rating: 5 },
              { name: "Alex G.", role: "Freelancer", text: "Authentic taste talaga. Parang homemade ng lola mo. Solid na combo sa mainit na rice plus itlog!", rating: 5 }
            ].map((testi, i) => (
              <motion.div 
                key={i}
                className="min-w-[300px] md:min-w-[380px] bg-amber-50 p-8 rounded-3xl snap-center border border-orange-100"
              >
                <div className="flex gap-1 mb-4 text-accent">
                  {[...Array(testi.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-700 italic mb-6 leading-relaxed">"{testi.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    {testi.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-slate-800">{testi.name}</div>
                    <div className="text-xs text-slate-500 font-medium uppercase">{testi.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-center mt-12 bg-white p-12 rounded-3xl border-2 border-dashed border-slate-200 text-slate-400">
             <p className="text-xl font-bold italic">Visual Grid: Instagram/TikTok Style Feed showcasing customer photos of their meals</p>
          </div>
        </div>
      </section>

      {/* 6. HOW TO ORDER SECTION */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="container mx-auto px-4">
          <SectionTitle light subtitle="Madali lang bumili! Follow these steps:">
            Paano mag-Order?
          </SectionTitle>
          
          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Message Us", desc: "Message us on Messenger or WhatsApp" },
              { step: "2", title: "Choose", desc: "Select your flavors and sizes" },
              { step: "3", title: "Confirm", desc: "Check details & payment method" },
              { step: "4", title: "Deliver", desc: "Wait for it at your doorstep" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-white text-orange-600 font-black text-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-orange-100 text-sm">{item.desc}</p>
                {i < 3 && <div className="hidden md:block absolute top-8 right-0 transform translate-x-1/2 text-orange-400 opacity-30"><ArrowRight /></div>}
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <CTAButton variant="outline" className="bg-white border-white text-orange-600 hover:bg-orange-50 font-black">CHAT TO ORDER NOW</CTAButton>
          </div>
        </div>
      </section>

      {/* 7. RESELLER OPPORTUNITY SECTION */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center gap-12 relative">
            <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
              <ShoppingBag size={200} />
            </div>
            
            <div className="md:w-3/5 relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6">Gusto mong kumita na nasa bahay lang?</h2>
              <p className="text-xl text-orange-100 mb-10 leading-relaxed">
                Be a <span className="font-bold text-white underline decoration-accent decoration-4 underline-offset-4">Papa Josh Partner</span>. Easy to sell, trusted quality, and high profit margin! Perfect for students and stay-at-home parents.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Low starting capital",
                  "Free marketing materials provided",
                  "Exclusive discounts for bulk orders",
                  "Join a community of successful sellers"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold">
                    <CheckCircle2 className="text-accent shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              
              <CTAButton className="bg-white text-orange-600 border-white hover:bg-orange-50">Be a Reseller Today</CTAButton>
            </div>
            
            <div className="md:w-2/5 text-center">
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20">
                <p className="text-accent font-black text-6xl mb-2">30%</p>
                <p className="text-xl font-bold mb-4 uppercase tracking-wider">Potential Growth</p>
                <p className="text-orange-100 italic text-sm">"Nagsimula lang ako sa 1 box, ngayon 100 boxes na per week! - Sarah, Reseller since 2023"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRICING SECTION */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Affordable treats for everyone!">
            Simple Pricing & Offers
          </SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Snack Jar", size: "120g", price: "₱65", type: "Budget Choice" },
              { name: "Family Pack", size: "250g", price: "₱120", type: "Home Favorite", highlight: true },
              { name: "Barkada Box", size: "5 Jars Mix", price: "₱299", type: "Special Promo" }
            ].map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-3xl text-center bg-white border-2 flex flex-col items-center ${p.highlight ? 'border-primary shadow-2xl scale-105 z-10' : 'border-slate-100'}`}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">{p.type}</p>
                <h3 className="text-2xl font-bold text-slate-800 mb-1">{p.name}</h3>
                <p className="text-slate-500 mb-6 font-medium tracking-wide">Size: {p.size}</p>
                <div className="text-5xl font-black text-secondary mb-8">{p.price}</div>
                <div className="mt-auto w-full">
                  <button className={`w-full py-4 rounded-2xl font-bold transition-all ${p.highlight ? 'bg-primary text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                    Select {p.name}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 bg-white p-10 rounded-3xl border-2 border-secondary/20 max-w-2xl mx-auto text-center border-dashed">
            <h4 className="text-xl font-bold text-secondary mb-2 flex items-center justify-center gap-2">
              <Flame /> PROMO PACK: 3 Spicy Jars for only ₱180!
            </h4>
            <p className="text-slate-600 mb-6">Limited stocks only. Valid until supplies last.</p>
            <div className="font-black text-slate-400 italic">Visual: Bundle package mock-up with a colorful "SALE" tag</div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionTitle subtitle="May tanong ka pa ba? We got answers.">
            Frequently Asked Questions
          </SectionTitle>
          
          <div className="bg-white rounded-3xl overflow-hidden border border-orange-100 shadow-sm">
            <FAQItem 
              question="Gaano katagal ang shelf life?" 
              answer="Ang bawat jar ay tatagal hanggang 6 months basta't hindi pa nabubuksan at nakatabi sa cool, dry place. Kapag nabuksan na, recommended kainin within 1 month at itago sa ref para sa extra freshness." 
            />
            <FAQItem 
              question="May MSG ba ito or Preservatives?" 
              answer="Proudly zero preservatives! Papa Josh uses traditional cooking techniques and carefully selected spices to preserve the dish naturally." 
            />
            <FAQItem 
              question="Do you deliver nationwide?" 
              answer="Yes! We ship nationwide via standard couriers (J&T, LBC, etc.). We also offer same-day delivery via Lalamove or Grab for Metro Manila area." 
            />
            <FAQItem 
              question="Anong payment methods ang tinatanggap niyo?" 
              answer="Tumatanggap kami ng GCash, Maya, Bank Transfer (BPI/BDO), at Cash on Delivery (selected areas)." 
            />
            <FAQItem 
              question="Saan po gawa ito?" 
              answer="Lahat ng produkto namin ay homemade with love, freshly cooked weekly sa aming main kitchen." 
            />
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA SECTION */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] bg-repeat" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Ready na ba ang <br /> <span className="text-primary italic">Extra Rice</span> mo?
            </h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Limited stocks produced weekly to ensure freshness. Get yours now before we run out again!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <CTAButton icon={ShoppingBag} variant="primary" className="w-full sm:w-auto h-16 px-12 text-xl">ORDER NOW</CTAButton>
              <div className="flex items-center gap-3 text-white/60 font-bold">
                 <Package /> Faster Delivery for Bulk
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-slate-950 text-slate-500 border-t border-slate-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="text-white text-2xl font-black tracking-tighter italic">
              PAPA <span className="text-primary">JOSH</span>
            </div>
            <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-primary transition-colors">Home</a>
              <a href="#" className="hover:text-primary transition-colors">Products</a>
              <a href="#" className="hover:text-primary transition-colors">Reseller</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><MessageCircle size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Phone size={20} /></a>
            </div>
          </div>
          <div className="text-center text-xs border-t border-slate-900 pt-8">
            © 2024 Papa Josh Chicken Flakes. All Rights Reserved.
            <div className="mt-4 flex flex-wrap justify-center gap-4 opacity-50">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* BONUS: MARKETING DASHBOARD (Floating Preview for internal view, usually not shown on public site but here for the prompt request) */}
      <div className="fixed bottom-4 right-4 z-50 group">
        <button className="bg-slate-900 text-white p-3 rounded-full shadow-2xl hover:bg-primary transition-all flex items-center gap-2">
           <Award size={20} /> <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">Bonus Marketing Hooks</span>
        </button>
        <div className="absolute bottom-full right-0 mb-4 w-72 bg-white rounded-3xl shadow-2xl p-6 border border-slate-200 hidden group-hover:block animate-in slide-in-from-bottom-5">
           <h5 className="font-bold text-slate-800 mb-4 underline">Marketing Bonus Material</h5>
           
           <div className="space-y-4 text-xs">
              <div>
                <p className="font-black text-primary uppercase">3 Headline Variations</p>
                <ul className="list-disc ml-4 mt-1 opacity-70">
                  <li>"From Jar to Rice: The 10-Second Gourmet Meal."</li>
                  <li>"Hindi Kailangan ng Mahal para sa Masarap na Ulam."</li>
                  <li>"Papa Josh: Ang Authentikhong Chicken Pastil ng Bayan."</li>
                </ul>
              </div>
              <div>
                <p className="font-black text-primary uppercase">3 Promo Ideas</p>
                <ul className="list-disc ml-4 mt-1 opacity-70">
                  <li>"Rice-Ready Bundle: Save 15% on 3 Jars."</li>
                  <li>"Student ID Special: Free Extra Sachet for Students."</li>
                  <li>"Early Bird Reseller Kit: Start business for only ₱999."</li>
                </ul>
              </div>
              <div>
                <p className="font-black text-primary uppercase">3 Viral Hooks (TikTok)</p>
                <ul className="list-disc ml-4 mt-1 opacity-70">
                  <li>"POV: You found the ulam that saved your college budget."</li>
                  <li>"Wait for the crunch! Trying the most viral chicken flakes."</li>
                  <li>"Stop eating instant noodles! Do this instead."</li>
                </ul>
              </div>
           </div>
        </div>
      </div>

    </div>
  );
}
