import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Copy, ShieldAlert, ArrowRight, Loader, MessageCircle, Mail } from 'lucide-react';
import { ContactMessage } from '../types';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brandName, setBrandName] = useState('');
  const [campaignType, setCampaignType] = useState('reels-sequence');
  const [budgetRange, setBudgetRange] = useState('$1K - $3K');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<ContactMessage | null>(null);

  // Helper to format WhatsApp message string
  const getWhatsAppLink = (msg: ContactMessage) => {
    const textStr = `🌟 *NEW COLLABORATION BRIEF* 🌟

👤 *Name:* ${msg.name}
✉️ *Email:* ${msg.email}
🏢 *Brand:* ${msg.brandName || 'N/A'}
💼 *Campaign:* ${msg.campaignType.toUpperCase().replace('-', ' ')}
💰 *Budget:* ${msg.budgetRange}
📅 *Timeline:* ${msg.timeline || 'Flexible'}

📝 *Brief & Goals:*
"${msg.message}"

_Ref Code: ${msg.id}_`;
    return `https://wa.me/918891396469?text=${encodeURIComponent(textStr)}`;
  };

  // Helper to format MailTo link string
  const getMailToLink = (msg: ContactMessage) => {
    const subject = `Wander in Kochi Collaboration Inquiry - ${msg.brandName || msg.name}`;
    const bodyText = `Hi Jithin,

I would love to explore a brand collaboration with "Wander in Kochi"! Here are the details of our campaign brief:

- Brand Name: ${msg.brandName || 'N/A'}
- Contact Person: ${msg.name}
- Contact Email: ${msg.email}
- Desired Campaign Structure: ${msg.campaignType.toUpperCase().replace('-', ' ')}
- Sought Timeline: ${msg.timeline || 'Flexible'}
- Expected Budget: ${msg.budgetRange}

--- BRIEF & OBJECTIVES ---
${msg.message}

---
Ref Code: ${msg.id}
Sent from Wander in Kochi Brand Site`;
    return `mailto:jithinjeh12@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Name, Email, and Message detail are required parameters.");
      return;
    }

    setIsSubmitting(true);

    // Simulate network server delay for realism
    setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000);
      const newInquiry: ContactMessage = {
        id: `WNDR-${code}`,
        name,
        email,
        brandName,
        campaignType,
        budgetRange,
        timeline,
        message,
        createdAt: new Date().toISOString(),
      };

      // Save to client local storage for state tracking persistence
      try {
        const stored = localStorage.getItem('kochi_brand_inquiries');
        const list = stored ? JSON.parse(stored) : [];
        list.push(newInquiry);
        localStorage.setItem('kochi_brand_inquiries', JSON.stringify(list));
      } catch (err) {
        console.error("Local storage sync error:", err);
      }

      setSuccessMsg(newInquiry);
      setIsSubmitting(false);

      // Clean inputs
      setName('');
      setEmail('');
      setBrandName('');
      setTimeline('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact-form-section" className="w-full bg-neutral-950 px-6 py-20 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          
          {/* Left information panel (2/5 columns on desktop) */}
          <div className="lg:col-span-2 flex flex-col gap-6 text-left">
            <div>
              <span className="text-amber-500 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">
                LET&apos;S TALK DIRECTION
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-[0.06em] font-light mt-1">
                Collaborations & Commissions
              </h2>
              <p className="text-stone-400 text-xs sm:text-sm font-light mt-3 leading-relaxed tracking-wide">
                Whether you own a premium beachside resort, an artisanal craft distillery, a sustainable design label, or you are running a regional tourism initiative, let&apos;s build sensory campaigns that move.
              </p>
            </div>

            {/* Direct guidelines items representing Phase 4 */}
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-3.5">
                <div className="w-9 h-9 rounded-full bg-neutral-900 border border-stone-800 flex items-center justify-center flex-shrink-0 text-amber-500 font-mono text-xs font-bold font-serif">
                  1
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold tracking-wide">SLA Engagement</h4>
                  <p className="text-stone-400 text-[11px] leading-relaxed tracking-wide">
                    Expect a curated personalized deck and proposal back in your inbox within 24 working hours.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5">
                <div className="w-9 h-9 rounded-full bg-neutral-900 border border-stone-800 flex items-center justify-center flex-shrink-0 text-amber-500 font-mono text-xs font-bold font-serif">
                  2
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold tracking-wide">Direct Business Access</h4>
                  <p className="text-stone-400 text-[11px] leading-relaxed tracking-wide">
                    Skip agency markups. Connect directly with me via email at <span className="text-amber-400 hover:underline">jithinjeh12@gmail.com</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Shield warning disclaimer */}
            <div className="mt-4 p-4 rounded-xl border border-stone-850 bg-neutral-900/40 text-[10.5px] font-mono text-stone-500 flex gap-2.5 items-start">
              <ShieldAlert className="h-4.5 w-4.5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>Only taking 3 brand campaigns for Q3/2026 to guarantee premium focused content delivery. Secure your partnership slot now.</span>
            </div>
          </div>

          {/* Right actual interactive sheet (3/5 columns on desktop) */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {!successMsg ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="p-6 md:p-8 rounded-2xl bg-neutral-900 border border-stone-850 flex flex-col gap-5 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Brand Name field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="brand-name-input" className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                        Brand / Company Name
                      </label>
                      <input
                        id="brand-name-input"
                        type="text"
                        placeholder="e.g. Brunton Boatyard Hotels"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-800 bg-neutral-950 text-stone-100 text-xs tracking-wide focus:border-amber-500/50 focus:outline-none focus:ring-0 transition-colors"
                      />
                    </div>

                    {/* Contact Person Name field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-name-input" className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        id="contact-name-input"
                        type="text"
                        required
                        placeholder="e.g. Jithin Dev"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-800 bg-neutral-950 text-stone-100 text-xs tracking-wide focus:border-amber-500/50 focus:outline-none focus:ring-0 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Agent Email Address field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-email-input" className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                        Contact Email *
                      </label>
                      <input
                        id="contact-email-input"
                        type="email"
                        required
                        placeholder="yourname@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-800 bg-neutral-950 text-stone-100 text-xs tracking-wide focus:border-amber-500/50 focus:outline-none focus:ring-0 transition-colors"
                      />
                    </div>

                    {/* Timeline expectations field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-timeline-input" className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                        Sought Timeline
                      </label>
                      <input
                        id="contact-timeline-input"
                        type="text"
                        placeholder="e.g., Late June, Q3 Launch"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-800 bg-neutral-950 text-stone-100 text-xs tracking-wide focus:border-amber-500/50 focus:outline-none focus:ring-0 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Campaign types and custom filters selection bubble inputs */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                      Desired Campaign Structure
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'reels-sequence', label: 'REELS SERIES' },
                        { id: 'photo-licensing', label: 'PHOTO STILLS' },
                        { id: 'press-trip', label: 'COLOUR TRIP' },
                        { id: 'consulting', label: 'CREATING CON' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCampaignType(item.id)}
                          className={`px-3 py-2 border rounded-md text-[9px] font-mono font-bold tracking-wider text-center transition-all cursor-pointer ${
                            campaignType === item.id
                              ? 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/10'
                              : 'bg-neutral-950 border-stone-800 text-stone-400 hover:border-stone-700'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Ranges Slider selectors */}
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-[10px] font-mono uppercase">
                      <span className="text-amber-400 font-bold tracking-wider">Expected Campaign Budget</span>
                      <span className="text-stone-400 font-semibold">{budgetRange} USD</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {['Under $1K', '$1K - $3K', '$3K - $5K', '$5K+'].map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setBudgetRange(range)}
                          className={`py-1.5 border rounded text-[9.5px] font-mono transition-colors cursor-pointer ${
                            budgetRange === range
                              ? 'border-amber-400 font-bold bg-amber-500/10 text-white'
                              : 'border-stone-800 bg-neutral-950 text-stone-400 hover:border-stone-750'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Narrative details text area */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message-text-area" className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                      Describe Your Brief / Target Goals *
                    </label>
                    <textarea
                      id="message-text-area"
                      required
                      rows={4}
                      placeholder="Outline details on the narrative focus. Specifically, what makes your brand uniquely authentic?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-stone-800 bg-neutral-950 text-stone-100 text-xs tracking-wide focus:border-amber-400/50 focus:outline-none focus:ring-0 transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  {/* Button trigger */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 mt-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-black text-xs font-mono font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-md shadow-amber-500/5 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        TRANSMITTING BRIEF <Loader className="h-4.5 w-4.5 animate-spin" />
                      </>
                    ) : (
                      <>
                        TRANSMIT INQUIRY <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 md:p-8 rounded-2xl bg-neutral-900 border border-stone-800 flex flex-col items-center text-center justify-center gap-5 min-h-[425px]"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="h-7 w-7 stroke-[1.8]" />
                  </div>

                  <div className="flex flex-col gap-1 mt-1">
                    <span className="text-stone-500 font-mono text-[9px] tracking-[0.25em] uppercase">
                      INQUIRY LOGGED SECURELY
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-white tracking-[0.05em]">
                      Brief Saved & Formatted!
                    </h3>
                    <p className="text-stone-300 text-xs font-light max-w-md mt-1 leading-relaxed tracking-wide">
                      Thanks, <span className="text-amber-400 font-semibold">{successMsg.name}</span>. Your brief for <span className="text-amber-400 font-semibold">{successMsg.brandName || "your brand"}</span> is stored in your client record.
                    </p>
                  </div>

                  {/* Direct Dispatch Section container */}
                  <div className="w-full bg-neutral-950 p-4 sm:p-5 rounded-xl border border-stone-850 flex flex-col gap-3.5 my-2">
                    <div className="text-center">
                      <span className="text-amber-400 font-mono text-[9px] tracking-[0.2em] uppercase font-bold">
                        DISPATCH YOUR BRIEF NOW
                      </span>
                      <p className="text-stone-450 text-[10px] sm:text-[11px] mt-1 tracking-wide leading-relaxed">
                        To guarantee instant delivery, choose an action below to send directly to Jithin Martin&apos;s WhatsApp or Email:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {/* WhatsApp trigger button */}
                      <a
                        href={getWhatsAppLink(successMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.02] text-white text-[11px] font-mono font-bold tracking-[0.1em] uppercase transition-all duration-300 text-center"
                      >
                        <MessageCircle className="h-4 w-4" /> SEND WHATSAPP
                      </a>

                      {/* Email trigger button */}
                      <a
                        href={getMailToLink(successMsg)}
                        className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 hover:scale-[1.02] text-black text-[11px] font-mono font-bold tracking-[0.1em] uppercase transition-all duration-300 text-center"
                      >
                        <Mail className="h-4 w-4" /> SEND EMAIL
                      </a>
                    </div>
                  </div>

                  {/* Transaction code snippet copy details */}
                  <div className="bg-neutral-950 p-3 px-4 rounded-xl border border-stone-850 flex items-center justify-between gap-6 w-full max-w-sm font-mono mt-1 text-xs">
                    <div className="text-left">
                      <span className="text-[7.5px] text-stone-500 block uppercase tracking-wider">REFERENCE CODE</span>
                      <span className="text-amber-400 text-xs font-bold font-mono">{successMsg.id}</span>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(successMsg.id);
                        alert("Reference Inquiry Code copied directly to your dashboard clipboard.");
                      }}
                      className="p-1.5 rounded hover:bg-neutral-900 text-stone-450 hover:text-amber-400 transition-colors duration-200 cursor-pointer"
                      title="Copy code link"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => setSuccessMsg(null)}
                    className="flex items-center gap-2 text-stone-500 hover:text-amber-400 transition-all font-mono tracking-widest text-[9px] font-bold mt-1 uppercase cursor-pointer"
                  >
                    SEND AN ADDITIONAL PROPOSAL <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
