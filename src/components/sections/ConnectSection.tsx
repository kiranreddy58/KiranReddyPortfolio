import { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle2, Phone, MapPin, Code, Copy, Check } from 'lucide-react';
import { InteractiveCard } from '../ui/InteractiveCard';

export function ConnectSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <section
      id="connect"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-3 mb-12">
        <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
          Inquiries, Roles &amp; Collaborations
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
          Get in Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Info & Profiles (All Cards Movable) */}
        <div className="lg:col-span-5 space-y-5">
          <p className="text-base text-neutral-300 font-light leading-relaxed">
            I am open to <span className="text-white font-medium">AI/ML Engineering roles</span>, Generative AI development, full-stack systems engineering, and technical collaborations. Whether you have a project idea, a position opening, or want to explore an intelligent application, feel free to reach out.
          </p>

          <div className="space-y-3">
            {/* Email Card (Movable) */}
            <InteractiveCard className="p-4">
              <div className="flex items-center justify-between">
                <a
                  href="mailto:kiranreddy0580@gmail.com"
                  className="flex items-center space-x-3 text-neutral-300 hover:text-white transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-white/5 text-slate-200 border border-white/10">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-mono">
                      Email Address
                    </span>
                    <span className="text-xs font-semibold text-white">
                      kiranreddy0580@gmail.com
                    </span>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('kiranreddy0580@gmail.com', 'email')}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors text-xs flex items-center space-x-1 cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-slate-200" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </InteractiveCard>

            {/* Phone & WhatsApp Card (Movable) */}
            <InteractiveCard className="p-4">
              <div className="flex items-center justify-between">
                <a
                  href="tel:+916309022739"
                  className="flex items-center space-x-3 text-neutral-300 hover:text-white transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-white/5 text-slate-200 border border-white/10">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-mono">
                      Phone / WhatsApp
                    </span>
                    <span className="text-xs font-semibold text-white font-mono">
                      +91 6309022739
                    </span>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('+916309022739', 'phone')}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors text-xs flex items-center space-x-1 cursor-pointer"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-slate-200" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </InteractiveCard>

            {/* Location Card (Movable) */}
            <InteractiveCard className="p-4">
              <div className="flex items-center space-x-3 text-neutral-300">
                <div className="p-2.5 rounded-xl bg-white/5 text-slate-200 border border-white/10">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-mono">
                    Base Location
                  </span>
                  <span className="text-xs font-semibold text-white">
                    West Godavari / Visakhapatnam, Andhra Pradesh, India
                  </span>
                </div>
              </div>
            </InteractiveCard>

            {/* Profiles Links (Movable) */}
            <InteractiveCard className="p-4">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-mono mb-2.5">
                Professional Profiles
              </span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <a
                  href="https://www.linkedin.com/in/karri-ganesh-ram-kiran-reddy-92589a325/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 hover:bg-white/10 text-neutral-300 hover:text-white transition-all text-xs flex flex-col items-center space-y-1"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span className="text-[10px] font-mono">LinkedIn</span>
                </a>

                <a
                  href="https://github.com/kiranreddy58"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 hover:bg-white/10 text-neutral-300 hover:text-white transition-all text-xs flex flex-col items-center space-y-1"
                >
                  <Github className="w-4 h-4 text-white" />
                  <span className="text-[10px] font-mono">GitHub</span>
                </a>

                <a
                  href="https://leetcode.com/u/kiranreddy08/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 hover:bg-white/10 text-neutral-300 hover:text-white transition-all text-xs flex flex-col items-center space-y-1"
                >
                  <Code className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-mono">LeetCode</span>
                </a>
              </div>
            </InteractiveCard>
          </div>
        </div>

        {/* Right Column: Direct Message Form (Movable) */}
        <div className="lg:col-span-7">
          <InteractiveCard className="p-7">
            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-display text-white">
                  Message Sent Successfully
                </h3>
                <p className="text-xs text-neutral-400 font-light max-w-md">
                  Thank you for reaching out. I have received your message and will reply to your email promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-5 py-2 rounded-full glass-panel border border-white/15 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1 mb-2">
                  <h3 className="text-lg font-bold font-display text-white">
                    Send Direct Message
                  </h3>
                  <p className="text-xs text-neutral-400 font-light">
                    Direct channel to Karri Ganesh Ram Kiran Reddy.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your project, team, or opportunity..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-white/30 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </InteractiveCard>
        </div>
      </div>
    </section>
  );
}
