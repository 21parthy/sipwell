/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  CheckCircle2, 
  Droplets, 
  Zap, 
  Heart,
  MessageCircle,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md h-[80px] shadow-sm border-b border-black/5" : "bg-brand-bg h-[80px]"}`}>
      <div className="max-w-7xl mx-auto h-full px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black font-display tracking-widest text-brand-text">
            SIPWELL
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-[14px] font-semibold">
          <a href="#story" className="hover:opacity-60 transition-opacity">OUR STORY</a>
          <a href="#why" className="hover:opacity-60 transition-opacity">WHY PROTEIN?</a>
          <a href="#faq" className="hover:opacity-60 transition-opacity">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 bg-brand-orange text-white px-6 py-3 rounded-full font-bold text-[14px] hover:scale-105 transition-all shadow-brand-orange">
            BUY VARIETY PACK — ₹1,500
          </button>
          <button className="md:hidden">
            <Menu className="text-brand-text" />
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-[80px] hero-gradient">
      <div className="max-w-7xl mx-auto px-16 grid md:grid-cols-2 gap-12 items-center z-10 py-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-[56px] font-extrabold leading-[1.1] text-brand-text">
            Fuel your game, <br />
            not just your gym.
          </h1>
          <p className="text-[18px] text-brand-text/80 max-w-lg font-medium leading-[1.6]">
            Clean, plant-based protein designed for active seniors like Ramesh. No sugar, no seed oils, no prep—just tear, pour, and stir into water.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 pt-4 items-center">
            <button className="bg-brand-orange text-white px-10 py-4 rounded-full font-bold text-[16px] hover:scale-105 transition-transform shadow-brand-orange">
              Shop 30 Sachet Box
            </button>
            <div className="flex flex-col">
              <span className="font-black text-2xl">₹1,500</span>
              <span className="text-[12px] opacity-60 font-bold tracking-tight">Free Shipping Pan-India</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="product-visual relative"
        >
           <div className="relative w-[320px] h-[380px] mx-auto tri-split-bg rounded-[12px] box-shadow-vibrant border-[4px] border-white flex flex-col items-center pt-10">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1584305650812-7067d265e31c?auto=format&fit=crop&q=80&w=400" 
                  alt="SipWell Box" 
                  className="w-full h-full object-cover rounded-[8px] opacity-20 mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 font-display font-black text-[42px] text-black tracking-tighter">SIPWELL</div>
              <div className="relative z-10 mt-2 font-bold text-[12px] uppercase tracking-wider text-black/60">30 Sachets Variety Pack</div>
              <div className="relative z-10 mt-auto mb-5 text-[10px] font-black opacity-80 uppercase tracking-[0.2em]">LEMON | GINGER | ORIGINAL</div>
              
              {/* Badge */}
              <div className="absolute -top-5 -right-5 w-[80px] h-[80px] bg-white rounded-full flex flex-col items-center justify-center shadow-lg border-2 border-brand-text z-20">
                <span className="font-black text-2xl leading-none">9g</span>
                <span className="text-[10px] font-bold">PROTEIN</span>
              </div>

              {/* Sachet Grid Placeholder */}
              <div className="absolute -bottom-10 left-[-40px] flex gap-3 z-30">
                 <div className="w-[100px] h-[140px] rounded-lg bg-brand-blue border-2 border-white shadow-lg flex flex-col items-center justify-between p-3 font-black text-[10px]">
                   <span>SIPWELL</span>
                   <div className="text-xl">🍃</div>
                   <span>ORIGINAL</span>
                 </div>
                 <div className="w-[100px] h-[140px] rounded-lg bg-brand-yellow border-2 border-white shadow-lg flex flex-col items-center justify-between p-3 font-black text-[10px]">
                   <span>SIPWELL</span>
                   <div className="text-xl">🍋</div>
                   <span>LEMON</span>
                 </div>
                 <div className="w-[100px] h-[140px] rounded-lg bg-brand-orange border-2 border-white shadow-lg flex flex-col items-center justify-between p-3 font-black text-[10px]">
                   <span>SIPWELL</span>
                   <div className="text-xl">🪵</div>
                   <span>GINGER</span>
                 </div>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
    return (
        <section id="why" className="py-24 px-6 bg-brand-card">
            <div className="max-w-3xl mx-auto text-center space-y-8">
                <span className="text-brand-orange font-black uppercase tracking-widest text-sm">The SipWell Philosophy</span>
                <h2 className="text-4xl md:text-5xl font-black text-brand-text">Why SipWell?</h2>
                <p className="text-xl text-brand-text/70 leading-relaxed font-medium">
                    You play pickleball 4 times a week. You love your morning walks. But you're tiring faster than you'd like. 
                    <br/><br/>
                    Traditional protein is either for bodybuilders or feels like medicine. Most are filled with seed oils and artificial sweeteners. 
                    <span className="text-brand-text font-bold italic"> SipWell is the middle ground.</span> Clean, refreshing, and designed for your active retirement.
                </p>
            </div>

            <div className="max-w-7xl mx-auto mt-20 grid md:grid-cols-3 gap-8">
                {[
                    { title: "Joint Health", icon: <Heart className="text-rose-500" />, desc: "High-quality protein supports muscle retention, crucial for joint stability as we age." },
                    { title: "Energy Boost", icon: <Zap className="text-amber-500" />, desc: "A clean source of energy for those afternoon slumps without the sugar crash." },
                    { title: "Zero Preparation", icon: <Droplets className="text-brand-blue" />, desc: "No blenders, no mess. Just a sachet and water. It's that simple." }
                ].map((item, idx) => (
                    <div key={idx} className="bg-white p-10 rounded-[2.5rem] border border-brand-text/5 hover:border-brand-orange/20 transition-all shadow-sm group">
                        <div className="w-16 h-16 bg-brand-bg rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            {item.icon}
                        </div>
                        <h3 className="text-2xl font-black mb-4">{item.title}</h3>
                        <p className="text-brand-text/60 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

const HowTo = () => {
    return (
        <section className="py-24 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
                    <div className="space-y-4">
                        <span className="text-brand-orange font-black uppercase tracking-widest text-sm">The 30-Second Ritual</span>
                        <h2 className="text-4xl md:text-6xl font-black">Tear. Pour. Stir.</h2>
                    </div>
                    <p className="max-w-md text-brand-text/60 font-medium">Protein that respects your time. No bulky tubs, just pocket-sized sachets for the modern active lifestyle.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {[
                        { step: "01", label: "Tear", desc: "Open a pocket sachet of your favorite flavor.", color: "bg-brand-blue", img: "https://images.unsplash.com/photo-1620912189865-1e8a33da4c5e?auto=format&fit=crop&q=80&w=500" }, // Hand opening/tearing sachet-like item
                        { step: "02", label: "Pour", desc: "Add to 200ml of cold or room-temp water.", color: "bg-brand-yellow", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=500" }, // Pouring liquid/powder into water
                        { step: "03", label: "Stir", desc: "Give it a quick stir. Watch it dissolve instantly.", color: "bg-brand-orange", img: "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?auto=format&fit=crop&q=80&w=500" } // Stirring a clear drink
                    ].map((step, idx) => (
                        <div key={idx} className="relative group">
                            <div className={`aspect-square w-full rounded-[3rem] ${step.color} overflow-hidden shadow-2xl transition-transform duration-500 group-hover:-rotate-2 border-4 border-white`}>
                                <img 
                                    src={step.img} 
                                    alt={step.label}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <div className="mt-8 flex gap-6">
                                <span className="text-5xl font-black text-brand-text/10">{step.step}</span>
                                <div>
                                    <h4 className="text-2xl font-black mb-2">{step.label}</h4>
                                    <p className="text-brand-text/60 font-medium">{step.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const WhatsAppCTA = () => (
    <a 
        href="https://wa.me/910000000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border-2 border-white group shadow-[#25D366]/40"
    >
        <span className="absolute right-full mr-4 bg-white text-brand-text px-4 py-2 rounded-lg text-sm font-bold shadow-xl opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none whitespace-nowrap border border-brand-text/5">
            Questions? Chat with us!
        </span>
        <MessageCircle size={32} />
    </a>
);

const ProductSection = () => {
    const [activeFlavor, setActiveFlavor] = useState("Neutral");

    const nutrition = {
        Neutral: { energy: "10 cal", protein: "9g", fat: "0g", sugar: "0g", sodium: "50mg", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800" },
        Lemon: { energy: "13 cal", protein: "9g", fat: "0g", sugar: "0.2g", sodium: "55mg", img: "https://images.unsplash.com/photo-1568569350062-ebec3cd1e662?auto=format&fit=crop&q=80&w=800" },
        Ginger: { energy: "15 cal", protein: "9g", fat: "0g", sugar: "0.5g", sodium: "60mg", img: "https://images.unsplash.com/photo-1599940824399-b883d03777a4?auto=format&fit=crop&q=80&w=800" }
    };

    return (
        <section id="product" className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
                {/* Visual side */}
                <div className="sticky top-24 space-y-8">
                    <div className="relative aspect-square rounded-[3rem] bg-brand-bg overflow-hidden flex items-center justify-center border border-brand-card">
                        <img 
                            src={nutrition[activeFlavor as keyof typeof nutrition].img} 
                            alt={`${activeFlavor} Ingredients`}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-8 left-8 bg-brand-orange text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-lg">
                            Variety Pack — 30 Sachets
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {["Neutral", "Lemon", "Ginger"].map((flavor) => (
                            <button 
                                key={flavor}
                                onClick={() => setActiveFlavor(flavor)}
                                className={`p-4 rounded-2xl border-2 transition-all text-center ${activeFlavor === flavor ? "border-brand-text bg-brand-card scale-105 shadow-md" : "border-brand-text/5 hover:border-brand-text/20"}`}
                            >
                                <div className={`w-8 h-8 rounded-full mx-auto mb-2 ${flavor === "Neutral" ? "bg-brand-blue" : flavor === "Lemon" ? "bg-brand-yellow" : "bg-brand-orange"}`} />
                                <span className="text-xs font-bold uppercase tracking-wider">{flavor}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content side */}
                <div className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-5xl font-black text-brand-text">The Variety Pack</h2>
                        <p className="text-3xl font-bold text-brand-orange">₹1,500 <span className="text-sm text-brand-text/40 font-black tracking-widest uppercase ml-2">Inc. of all taxes</span></p>
                        <p className="text-lg text-brand-text/60 font-medium leading-relaxed">
                            Start your morning with Ginger, refresh your afternoon with Lemon, or add Neutral to your favorite juice. 30 servings of clean, bioavailable protein in one box.
                        </p>
                    </div>

                    <div className="bg-brand-bg p-8 rounded-[2rem] border border-brand-text/5">
                        <h4 className="text-xl font-black mb-6 flex items-center gap-2">
                             Nutrition Facts <span className="text-brand-text/30 font-bold">— Per Sachet ({activeFlavor})</span>
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                            {Object.entries(nutrition[activeFlavor as keyof typeof nutrition])
                                .filter(([key]) => key !== 'img')
                                .map(([key, val]) => (
                                    <div key={key} className="bg-white p-4 rounded-xl shadow-sm border border-brand-text/5">
                                        <div className="text-[10px] uppercase font-black tracking-widest text-brand-text/40 mb-1">{key}</div>
                                        <div className="text-lg font-black">{val as string}</div>
                                    </div>
                                ))}
                        </div>
                        <p className="mt-6 text-[10px] text-brand-text/40 uppercase font-black tracking-[0.2em] leading-relaxed">
                            Ingredients: Native Whey Protein, Natural Electrolytes, {activeFlavor === "Neutral" ? "None" : `Dried ${activeFlavor} Extract`}, Stevia Leaf. No fillers. No junk.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-xl font-black uppercase tracking-widest text-brand-orange">What's NOT inside?</h4>
                        <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                            {["No Seed Oils", "No Artificial Colors", "No Preservatives", "No Maltodextrin", "No Added Sugar", "No Casein"].map((item) => (
                                <div key={item} className="flex items-center gap-3 font-bold text-brand-text/70">
                                    <X className="text-rose-400" size={18} />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="pt-8">
                        <button className="w-full bg-brand-text text-white py-6 rounded-2xl font-black text-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                            Buy Now <ArrowRight />
                        </button>
                        <p className="text-center mt-4 text-xs font-bold text-brand-text/40 uppercase tracking-widest">
                            Secure Checkout with Razorpay — Free Shipping PAN India
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Testimonials = () => {
    return (
        <section className="py-24 px-6 bg-brand-bg">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center space-y-4">
                    <span className="text-brand-orange font-black uppercase tracking-widest text-sm text-shadow-sm">Trusted by your peers</span>
                    <h2 className="text-4xl md:text-5xl font-black">Join the Pickleball Pioneers</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {[
                        { 
                            name: "Ramesh, 60", 
                            quote: "I used to feel drained after the third set at the court. SipWell Ginger before the game has changed how much energy I have for the grandkids later.",
                            role: "Retired Civil Engineer"
                        },
                        { 
                            name: "Sunita, 58", 
                            quote: "Finally a protein that doesn't feel like a heavy meal. The Lemon flavor is so refreshing after my morning yoga sessions.",
                            role: "Avid Trekker"
                        }
                    ].map((t, idx) => (
                        <div key={idx} className="bg-white p-12 rounded-[3rem] border border-brand-text/5 flex flex-col justify-between shadow-sm">
                            <p className="text-2xl font-medium text-brand-text/80 leading-relaxed mb-8 italic">"{t.quote}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-brand-blue" />
                                <div>
                                    <div className="font-black text-brand-text">{t.name}</div>
                                    <div className="text-xs font-bold text-brand-text/40 uppercase tracking-widest">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const EmailCapture = () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            localStorage.setItem("sipwell_leads", JSON.stringify([...JSON.parse(localStorage.getItem("sipwell_leads") || "[]"), email]));
            setSubmitted(true);
        }
    };

    return (
        <section className="py-24 px-6 bg-brand-text text-white text-center">
            <div className="max-w-2xl mx-auto space-y-8">
                <div className="space-y-4">
                    <h2 className="text-4xl md:text-6xl font-black leading-tight">Get 10% off your <br /> first variety box.</h2>
                    <p className="text-white/60 font-medium">Join 5,000+ seniors making protein a daily ritual.</p>
                </div>

                {submitted ? (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white/10 p-8 rounded-2xl border border-white/20">
                        <CheckCircle2 className="mx-auto mb-4 text-brand-yellow" size={48} />
                        <h4 className="text-2xl font-black">Check your inbox!</h4>
                        <p className="text-white/60 mt-2 font-medium">Your personal code is on its way.</p>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                        <input 
                            type="email" 
                            placeholder="your.email@gmail.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 bg-white/5 border border-white/20 px-8 py-5 rounded-2xl text-lg font-bold outline-none focus:border-brand-orange transition-colors"
                        />
                        <button className="bg-brand-orange text-brand-text px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform">
                            Send Code
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
};

const OurStory = () => {
    return (
        <section id="story" className="py-24 px-6 bg-brand-bg relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
                <div className="space-y-8 relative z-10">
                    <span className="text-brand-orange font-black uppercase tracking-widest text-sm">Our Origin</span>
                    <h2 className="text-5xl font-black text-brand-text">Born on the Pickleball Court.</h2>
                    <p className="text-xl text-brand-text/70 leading-relaxed font-medium">
                        We saw a problem. Active people over 50 were being ignored by the nutrition industry. You either had to drink "bulky" chocolate sludge designed for 20-year-olds, or "clinical" powders that tasted like chalk.
                        <br/><br/>
                        SipWell was founded to bridge that gap. We used Native Whey — the purest form of protein — and blended it with natural flavors that Indians love. Ginger for the soul, Lemon for the heat, and Neutral for everything else.
                        <br/><br/>
                        No fluff. No seed oils. Just what you need to play that 5th set.
                    </p>
                    <div className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-brand-text/5 shadow-sm">
                        <div className="w-16 h-16 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                             <Heart size={32} />
                        </div>
                        <div>
                            <div className="font-black text-lg">Clean Label Guarantee</div>
                            <div className="text-brand-text/60 text-sm font-medium">FSSAI Certified & Lab Tested</div>
                        </div>
                    </div>
                </div>
                <div className="relative">
                    <img 
                        src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=800" 
                        alt="Seniors playing pickleball" 
                        className="rounded-[4rem] shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-1000 object-cover aspect-[4/5]"
                        referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-10 -left-10 bg-brand-yellow p-8 rounded-[2.5rem] shadow-xl max-w-[240px] rotate-[-5deg] border-4 border-white">
                        <p className="font-black text-brand-text leading-tight text-xl italic whitespace-normal">"Finally, a protein that doesn't feel like a chore."</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const questions = [
        { q: "Is SipWell safe for seniors with high BP?", a: "SipWell is low-sodium and contains no added sugar or artificial stimulants. However, we always recommend consulting your doctor before starting any new supplement." },
        { q: "How is it different from normal protein?", a: "Most proteins are designed for muscle bulk and use heavy sweeteners/thickeners. SipWell uses 'Native Whey' which is lighter, dissolves instantly in water, and feels like a fruit drink." },
        { q: "What is the protein source?", a: "We use Native Whey Isolate derived directly from fresh milk using cold-filtration, preserving all natural amino acids and immunoglobulins." },
        { q: "Can I drink it twice a day?", a: "Absolutely. Depending on your activity levels, 1-2 sachets a day is the ideal way to meet your daily protein requirements without bloating." },
        { q: "What is your shipping policy?", a: "We ship PAN India. Most orders reach within 3-5 business days. Tracking info is shared via WhatsApp/SMS." }
    ];

    return (
        <section id="faq" className="py-24 px-6 bg-white">
            <div className="max-w-3xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-4xl font-black">Common Questions</h2>
                    <p className="text-brand-text/60 font-medium tracking-tight">Everything you need to know about SipWell.</p>
                </div>

                <div className="space-y-4">
                    {questions.map((item, idx) => (
                        <div key={idx} className="border border-brand-text/5 rounded-2xl overflow-hidden shadow-sm">
                            <button 
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="w-full text-left p-6 flex justify-between items-center bg-brand-bg/30 hover:bg-brand-bg/80 transition-colors"
                            >
                                <span className="font-black text-lg tracking-tight">{item.q}</span>
                                <motion.div animate={{ rotate: openIndex === idx ? 180 : 0 }}>
                                    <ChevronRight className="text-brand-text/40" />
                                </motion.div>
                            </button>
                            <AnimatePresence>
                                {openIndex === idx && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="bg-white"
                                    >
                                        <div className="p-6 border-t border-brand-text/5 text-brand-text/70 font-medium leading-relaxed">
                                            {item.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-brand-bg pt-24 pb-12 px-6 border-t border-brand-text/5">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
                <div className="col-span-2 space-y-6">
                    <span className="text-3xl font-black tracking-tighter">SIPWELL</span>
                    <p className="text-brand-text/60 max-w-sm font-medium leading-relaxed">
                        Redefining everyday nutrition for the active Indian senior. Clean, sustainable, and refreshing.
                    </p>
                    <div className="flex gap-4">
                        {/* Social Icons Placeholder */}
                        <div className="w-10 h-10 rounded-full bg-white border border-brand-text/5 flex items-center justify-center hover:bg-brand-orange transition-colors cursor-pointer"><MessageCircle size={20} /></div>
                        <div className="w-10 h-10 rounded-full bg-white border border-brand-text/5 flex items-center justify-center hover:bg-brand-orange transition-colors cursor-pointer"><Heart size={20} /></div>
                    </div>
                </div>
                <div className="space-y-6">
                    <h5 className="font-black text-xs uppercase tracking-[0.2em] text-brand-text/40">Shop</h5>
                    <ul className="space-y-4 font-bold text-sm">
                        <li><a href="#product" className="hover:text-brand-orange transition-colors">Variety Pack</a></li>
                        <li><a href="#" className="hover:text-brand-orange transition-colors">Subscription</a></li>
                        <li><a href="#" className="hover:text-brand-orange transition-colors">Store Locator</a></li>
                    </ul>
                </div>
                <div className="space-y-6">
                    <h5 className="font-black text-xs uppercase tracking-[0.2em] text-brand-text/40">Support</h5>
                    <ul className="space-y-4 font-bold text-sm">
                        <li><a href="#" className="hover:text-brand-orange transition-colors">Shipping</a></li>
                        <li><a href="#" className="hover:text-brand-orange transition-colors">Returns</a></li>
                        <li><a href="#" className="hover:text-brand-orange transition-colors">Bulk Orders</a></li>
                        <li><a href="mailto:hello@sipwell.in" className="hover:text-brand-orange transition-colors">Contact Us</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto pt-12 border-t border-brand-text/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-xs font-bold text-brand-text/40 uppercase tracking-widest">© 2026 SipWell Nutrition Private Limited</p>
                <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-brand-text/40">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">FSSAI Lic: 11234462591</a>
                </div>
            </div>
        </footer>
    );
};

export default function App() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProblemSection />
      <HowTo />
      
      <ProductSection />
      <Testimonials />
      <EmailCapture />

      <OurStory />
      <FAQ />
      <Footer />

      <WhatsAppCTA />
    </main>
  );
}

