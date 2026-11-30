// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Download,
  ArrowRight,
  Send,
  CheckCircle,
  Loader2,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState("idle"); // idle | sending | sent | error

  const subscribe = async (e) => {
    e.preventDefault();
    setNewsStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/fornoble2@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          email,
          name: "Newsletter Subscriber",
          message: `New Noble Insights subscriber: ${email}`,
          _subject: `New Newsletter Subscriber - ${email}`,
          _template: "table",
          _replyto: email,
          _captcha: "false",
          _autoresponse: `Thank you for joining Noble Insights!

You are now subscribed to monthly thinking on finance, strategy and disciplined growth from Noble Edge Professional Services.

We will be in touch soon.

— Noble Edge Professional Services
Lagos Mainland, Nigeria`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      console.log("FormSubmit response:", res.status, data);
      if (!res.ok) throw new Error(data.message || "Failed");

      setNewsStatus("sent");
      setEmail("");
    } catch (err) {
      console.error(err);
      setNewsStatus("error");
    }
  };

  return (
    <footer className="w-full">
      {/* TOP GOLD CTA */}
      <div className="bg-[#E9C46A] text-black">
        <div className="w-full mx-auto px-6 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif-luxury text-[36px] sm:text-[44px] font-bold leading-tight">
              Ready to get your edge?
            </h2>
            <p className="text-[14px] sm:text-[15px] mt-1 max-w-[480px] leading-relaxed">
              Start with a confidential consultation. Tell us where you are — and where you intend to be.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/contact">
              <button className="bg-[#0A1628] text-white text-[13px] font-semibold px-5 py-3 flex items-center gap-2 rounded-full hover:scale-105 duration-200 hover:bg-black transition">
                Book a Consultation <ArrowRight size={15} />
              </button>
            </Link>
            <Link to="/download">
              <button className="border border-black text-black text-[13px] font-semibold px-5 py-3 flex items-center gap-2 hover:bg-black rounded-full hover:scale-105 duration-200 hover:text-white transition">
                <Download size={15} /> Downloads
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* BOTTOM NAVY FOOTER */}
      <div className="bg-[#0A1628] text-white">
        <div className="w-full mx-auto px-6 py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-[42px] h-[42px] border border-amber-300/20 flex items-center justify-center rounded-xl overflow-hidden">
                <img src="logo.png" alt="Noble Edge Logo" className="w-full h-full object-cover" />
             </div>
              <div className="leading-none">
                <p className="font-serif-luxury text-[17px] font-bold tracking-[0.12em]">NOBLE EDGE</p>
                <p className="text-[8px] font-bold tracking-[0.3em] text-[#E9C46A] mt-1">PROFESSIONAL SERVICES</p>
              </div>
            </div>
            <p className="text-[13px] text-slate-400 leading-relaxed mt-4">
              Clarity. Strategy. Growth. Independent financial and management counsel for businesses that want an edge.
            </p>
            <div className="space-y-2.5 mt-5 text-[13px] text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="text-[#E9C46A] mt-0.5 shrink-0" />
                Lagos Mainland, Nigeria
              </p>
              <div className="flex items-start gap-2">
                <Mail size={15} className="text-[#E9C46A] mt-0.5 shrink-0" />
                <div className="space-y-1 break-all">
                  <Link to="/contact?to=customer" className="block hover:text-[#E9C46A]">customerservice@nobleedgepro.com</Link>
                  <Link to="/contact?to=technical" className="block hover:text-[#E9C46A]">technicalservice@nobleedgepro.com</Link>
                  <Link to="/contact?to=advisory" className="block hover:text-[#E9C46A]">advisoryservice@nobleedgepro.com</Link>
                  <Link to="/contact?to=general" className="block hover:text-[#E9C46A]">fornoble2@gmail.com</Link>
                </div>
              </div>
              <p className="flex items-center gap-2">
                <Phone size={15} className="text-[#E9C46A] shrink-0" />
                <a href="tel:+2348035116452" className="hover:text-[#E9C46A]">+234 803 511 6452</a>
              </p>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-[14px] mb-4">Company</h4>
            <ul className="space-y-2.5 text-[13px] text-slate-400">
              <li><Link to="/services" className="hover:text-[#E9C46A]">Services</Link></li>
              <li><Link to="/about" className="hover:text-[#E9C46A]">About</Link></li>
              <li><Link to="/insights" className="hover:text-[#E9C46A]">Insights</Link></li>
              <li><Link to="/contact" className="hover:text-[#E9C46A]">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-[14px] mb-4">Services</h4>
            <ul className="space-y-2.5 text-[13px] text-slate-400">
              <li><Link to="/services" className="hover:text-[#E9C46A]">Financial Advisory</Link></li>
              <li><Link to="/services" className="hover:text-[#E9C46A]">Management Consulting</Link></li>
              <li><Link to="/services" className="hover:text-[#E9C46A]">Tax & Compliance</Link></li>
              <li><Link to="/services" className="hover:text-[#E9C46A]">Audit & Assurance</Link></li>
              <li><Link to="/services" className="hover:text-[#E9C46A]">Business Strategy</Link></li>
            </ul>
          </div>

          {/* Noble Insights - Newsletter */}
          <div>
            <h4 className="font-bold text-[14px] mb-4">Noble Insights</h4>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Monthly thinking on finance, strategy and disciplined growth.
            </p>
            {newsStatus === "sent" ? (
              <p className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 p-3 text-[13px] text-green-300 mt-4"><CheckCircle size={16}/> You're in! Check your inbox for Noble Insights.</p>
            ) : newsStatus === "error" ? (
              <p className="bg-red-500/10 border border-red-500/30 p-3 text-[13px] text-red-300 mt-4">
                Could not subscribe. Please try again or email us at fornoble2@gmail.com
                <button onClick={() => setNewsStatus("idle")} className="underline ml-1">Retry</button>
              </p>
            ) : (
              <form className="flex mt-4" onSubmit={subscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 min-w-0 bg-transparent border border-slate-600 px-3 py-2.5 text-[13px] placeholder:text-slate-500 outline-none focus:border-[#E9C46A]"
                />
                <button type="submit" disabled={newsStatus === "sending"} className="bg-[#E9C46A] text-black text-[13px] font-bold px-4 flex items-center gap-1.5 hover:bg-[#D4AF4A] shrink-0 disabled:opacity-60">
                  {newsStatus === "sending" ? <><Loader2 size={13} className="animate-spin"/> Joining...</> : <>Join <Send size={13} /></>}
                </button>
              </form>
            )}
            <p className="text-[11px] text-slate-500 mt-2">No spam. Unsubscribe anytime.</p>
            <Link to="/contact" className="inline-flex items-center gap-1 text-[12px] text-[#E9C46A] mt-3 hover:underline">Need help? Contact us <ArrowRight size={12}/></Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between gap-2 text-[12px] text-slate-500">
            <p>© {new Date().getFullYear()} Noble Edge Professional Services. All rights reserved.</p>
            <p className="flex gap-2">
              <Link to="/terms" className="hover:text-white">Privacy</Link> ·
              <Link to="/terms" className="hover:text-white">Terms</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}