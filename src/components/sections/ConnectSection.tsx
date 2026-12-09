import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Copy, ArrowUpRight } from 'lucide-react';
import { InteractiveCard } from '../ui/InteractiveCard';

export function ConnectSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="connect"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-2 mb-16 border-b border-[#EAE5DC] pb-6">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#78716C]">
          INQUIRIES &amp; COLLABORATION
        </div>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
          <span className="font-serif-luxury text-[#1C1917]">LET'S CREATE </span>
          <span className="font-serif-luxury text-[#C86D51]">SOMETHING GREAT</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Contacts */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-base text-[#57534E] font-light leading-relaxed">
            Open for AI/ML Engineering roles, Generative AI systems development, and technical collaborations. Have an opening or a project idea? Let's connect.
          </p>

          <div className="space-y-3 pt-2">
            {/* Email Card */}
            <InteractiveCard floatDelay={0} floatIntensity={3} className="p-4">
              <div className="flex items-center justify-between">
                <a
                  href="mailto:kiranreddy0580@gmail.com"
                  className="flex items-center space-x-3.5 group"
                >
                  <div className="p-2.5 rounded-xl bg-[#F2ECE2]/80 border border-[#EAE5DC] text-[#C86D51] group-hover:bg-[#C86D51] group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#78716C] uppercase tracking-wider block font-mono">
                      Email
                    </span>
                    <span className="text-sm font-semibold text-[#1C1917] group-hover:text-[#C86D51] transition-colors">
                      kiranreddy0580@gmail.com
                    </span>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('kiranreddy0580@gmail.com', 'email')}
                  className="p-2 rounded-lg bg-[#FAF7F2]/80 hover:bg-[#F2ECE2] text-[#78716C] hover:text-[#1C1917] transition-all text-xs cursor-pointer"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#C86D51]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </InteractiveCard>

            {/* Phone Card */}
            <InteractiveCard floatDelay={0.7} floatIntensity={4} className="p-4">
              <div className="flex items-center justify-between">
                <a
                  href="tel:+916309022739"
                  className="flex items-center space-x-3.5 group"
                >
                  <div className="p-2.5 rounded-xl bg-[#F2ECE2]/80 border border-[#EAE5DC] text-[#C86D51] group-hover:bg-[#C86D51] group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#78716C] uppercase tracking-wider block font-mono">
                      Phone / WhatsApp
                    </span>
                    <span className="text-sm font-semibold text-[#1C1917] group-hover:text-[#C86D51] transition-colors">
                      +91 63090 22739
                    </span>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('+916309022739', 'phone')}
                  className="p-2 rounded-lg bg-[#FAF7F2]/80 hover:bg-[#F2ECE2] text-[#78716C] hover:text-[#1C1917] transition-all text-xs cursor-pointer"
                  title="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-[#C86D51]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </InteractiveCard>

            {/* Location & Social */}
            <InteractiveCard floatDelay={1.4} floatIntensity={3} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-[#F2ECE2]/80 border border-[#EAE5DC] text-[#C86D51]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#78716C] uppercase tracking-wider block font-mono">
                      Location
                    </span>
                    <span className="text-sm font-semibold text-[#1C1917]">
                      Visakhapatnam, India
                    </span>
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/karri-ganesh-ram-kiran-reddy-92589a325/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-[#FAF7F2]/80 hover:bg-[#F2ECE2] text-[#78716C] hover:text-[#C86D51] transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </InteractiveCard>
          </div>
        </div>

        {/* Right Column: Inquiry Form in Semi-transparent Frosted Glass */}
        <div className="lg:col-span-7">
          <InteractiveCard floatDelay={0.5} floatIntensity={4} className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-white/40 border border-[#EAE5DC] text-[#1C1917] text-sm placeholder:text-[#A8A29E] focus:outline-none focus:border-[#C86D51] focus:bg-white/70 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/40 border border-[#EAE5DC] text-[#1C1917] text-sm placeholder:text-[#A8A29E] focus:outline-none focus:border-[#C86D51] focus:bg-white/70 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your role, project, or vision..."
                  className="w-full px-4 py-3 rounded-xl bg-white/40 border border-[#EAE5DC] text-[#1C1917] text-sm placeholder:text-[#A8A29E] focus:outline-none focus:border-[#C86D51] focus:bg-white/70 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#1C1917] hover:bg-[#C86D51] text-white font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center space-x-2"
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Message Sent</span>
                  </>
                ) : (
                  <>
                    <span>Send Inquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </InteractiveCard>
        </div>
      </div>
    </section>
  );
}
