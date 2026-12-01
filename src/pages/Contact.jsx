import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Mail, Phone, Send, CheckCircle, Loader2 } from "lucide-react";

const TABS = [
  { id: "customer", label: "Contact Customer Service", email: "customerservice@nobleedgepro.com", title: "Customer Service", desc: "General enquiries, complaints, feedback & follow-ups." },
  { id: "technical", label: "Contact Technical Service", email: "technicalservice@nobleedgepro.com", title: "Technical Service", desc: "Website, portal, documents or technical issues." },
  { id: "advisory", label: "Contact Advisory Service", email: "advisoryservice@nobleedgepro.com", title: "Advisory Service", desc: "Financial, management & HR advisory requests." },
  { id: "general", label: "General Services", email: "fornoble2@gmail.com", title: "General Services", desc: "Not sure where it goes? Send it here." },
];

// 👇 Smooth scroll with custom duration
const smoothScrollToTop = (duration = 800) => {
  const start = window.scrollY;
  const startTime = performance.now();

  const animate = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // ease-in-out - starts slow, speeds up, slows down at end
    const ease = progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;

    window.scrollTo(0, start * (1 - ease));

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState("general");
  const [form, setForm] = useState({ name:"", email:"", company:"", service:"Financial Consulting", inquiry:"General Inquiry", urgency:"Normal", platform:"Website", message:"" });
  const [status, setStatus] = useState("idle");
  const update = (k,v) => setForm(f => ({...f, [k]:v}));
  const active = TABS.find(t => t.id === tab);

  // Footer / Body email link -> smooth scroll to TOP + open correct form
  useEffect(() => {
    smoothScrollToTop(800);
    const to = searchParams.get("to");
    if (to === "customer") setTab("customer");
    if (to === "technical") setTab("technical");
    if (to === "advisory") setTab("advisory");
    if (to === "general") setTab("general");
  }, [searchParams]);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const payload = {
      name: form.name,
      email: form.email,
      company: form.company,
      service: form.service,
      inquiry: form.inquiry,
      urgency: form.urgency,
      platform: form.platform,
      department: active.title,
      intended_to: active.email,
      message: form.message,
      _subject: `New ${active.title} Request - ${form.service || form.inquiry} - ${form.name}`,
      _template: "table",
      _replyto: form.email,
    };
    fetch("https://formsubmit.co/ajax/fornoble2@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
    setTimeout(() => {
      setStatus("sent");
      setForm({ name:"", email:"", company:"", service:"Financial Consulting", inquiry:"General Inquiry", urgency:"Normal", platform:"Website", message:"" });
    }, 1200);
  };

  const inputCls = "border px-3 py-3 text-[14px] outline-none w-full rounded-full border-amber-500/50";
  const selectCls = "border px-3 py-3 text-[14px] w-full bg-white rounded-full border-amber-500/50";

  return (
    <div className="bg-white">
      <div className="bg-[#0A1628] text-white py-16"><div className="max-w-7xl mx-auto px-6"><p className="text-[11px] font-bold tracking-[0.3em] text-[#E9C46A]">CONTACT</p><h1 className="font-serif-luxury text-[42px] sm:text-[56px] font-bold mt-3">Tell us where you are —<br/><span className="italic text-[#E9C46A]">and where you intend to be.</span></h1></div></div>
      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="border p-5 flex gap-3 rounded-2xl"><MapPin className="text-[#C5A880]"/><div><h3 className="font-bold">Office</h3><p className="text-[14px] text-slate-600">Lagos Mainland, Nigeria</p></div></div>
          <div className="border p-5 flex gap-3 rounded-2xl"><Mail className="text-[#C5A880]"/><div><h3 className="font-bold">Email</h3><p className="text-[14px] text-slate-600">customerservice@nobleedgepro.com</p><p className="text-[14px] text-slate-600">technicalservice@nobleedgepro.com</p><p className="text-[14px] text-slate-600">advisoryservice@nobleedgepro.com</p><p className="text-[14px] text-slate-600">fornoble2@gmail.com</p></div></div>
          <div className="border p-5 flex gap-3 rounded-2xl"><Phone className="text-[#C5A880]"/><div><h3 className="font-bold">Phone</h3><p className="text-[14px] text-slate-600">+234 803 511 6452</p></div></div>
          <div className="bg-[#FFFBF0] p-5"><h3 className="font-bold">What happens next?</h3><p className="text-[13px] text-slate-600 mt-2 leading-relaxed">1. We review your request • 2. Partner responds • 3. Confidential conversation • 4. Engagement Planning Memorandum (EPM) before any fieldwork.</p></div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            {TABS.map(t => (
              <button key={t.id} type="button" onClick={() => { setTab(t.id); setStatus("idle"); }} className={`border p-4 text-left rounded-2xl transition-all ${tab === t.id ? "bg-[#0A1628] text-white border-[#0A1628]" : "bg-white border-slate-200 hover:border-[#E9C46A]"}`}>
                <p className="font-bold text-[14px]">{t.label}</p>
                <p className={`text-[12px] mt-1 ${tab === t.id ? "text-slate-300" : "text-slate-500"}`}>{t.email}</p>
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="border p-6 space-y-4 rounded-2xl">
            <div>
              <h2 className="font-bold text-[20px]">{active.title}</h2>
              <p className="text-[13px] text-slate-500 mt-1">{active.desc} • Sending to: {active.email}</p>
            </div>

            {status === "sent" && <p className="flex items-center gap-2 bg-green-50 border border-green-200 p-3 text-[13px] text-green-800"><CheckCircle size={16}/> Thank you — your request has been sent to {active.title}. A partner will respond shortly.</p>}
            {status === "error" && <p className="bg-red-50 border border-red-200 p-3 text-[13px] text-red-800">Something went wrong. Please email us directly at fornoble2@gmail.com</p>}

            {tab === "customer" && (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Full name *" value={form.name} onChange={e=>update("name",e.target.value)} className={inputCls}/>
                  <input required type="email" placeholder="Work email *" value={form.email} onChange={e=>update("email",e.target.value)} className={inputCls}/>
                </div>
                <input placeholder="Company / Organisation" value={form.company} onChange={e=>update("company",e.target.value)} className={inputCls}/>
                <select value={form.inquiry} onChange={e=>update("inquiry",e.target.value)} className={selectCls}><option>General Inquiry</option><option>Complaint</option><option>Feedback</option><option>Follow-up on previous request</option></select>
                <textarea required rows={5} placeholder="How can Customer Service help you?" value={form.message} onChange={e=>update("message",e.target.value)} className="border px-3 py-3 text-[14px] outline-none w-full rounded-2xl border-amber-500/50"/>
              </>
            )}

            {tab === "technical" && (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Full name *" value={form.name} onChange={e=>update("name",e.target.value)} className={inputCls}/>
                  <input required type="email" placeholder="Work email *" value={form.email} onChange={e=>update("email",e.target.value)} className={inputCls}/>
                </div>
                <select value={form.platform} onChange={e=>update("platform",e.target.value)} className={selectCls}><option>Website</option><option>Contact Form</option><option>Email Delivery</option><option>Document / Download</option><option>Other</option></select>
                <select value={form.urgency} onChange={e=>update("urgency",e.target.value)} className={selectCls}><option>Normal</option><option>Urgent</option><option>Critical - Can't access service</option></select>
                <textarea required rows={5} placeholder="Describe the technical issue — what were you trying to do, what happened, what device/browser?" value={form.message} onChange={e=>update("message",e.target.value)} className="border px-3 py-3 text-[14px] outline-none w-full rounded-2xl border-amber-500/50"/>
              </>
            )}

            {tab === "advisory" && (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Full name *" value={form.name} onChange={e=>update("name",e.target.value)} className={inputCls}/>
                  <input required type="email" placeholder="Work email *" value={form.email} onChange={e=>update("email",e.target.value)} className={inputCls}/>
                </div>
                <input placeholder="Company / Organisation" value={form.company} onChange={e=>update("company",e.target.value)} className={inputCls}/>
                <select value={form.service} onChange={e=>update("service",e.target.value)} className={selectCls}><option>Financial Consulting</option><option>Management Consulting</option><option>Human Resource Consulting</option><option>Not sure yet</option></select>
                <textarea required rows={5} placeholder="Tell us about your situation — investment, financing, governance, HR, turnaround..." value={form.message} onChange={e=>update("message",e.target.value)} className="border px-3 py-3 text-[14px] outline-none w-full rounded-2xl border-amber-500/50"/>
              </>
            )}

            {tab === "general" && (
              <>
                <div className="grid sm:grid-cols-2 gap-4 ">
                  <input required placeholder="Full name *" value={form.name} onChange={e=>update("name",e.target.value)} className={inputCls}/>
                  <input required type="email" placeholder="Work email *" value={form.email} onChange={e=>update("email",e.target.value)} className={inputCls}/>
                </div>
                <input placeholder="Company / Organisation" value={form.company} onChange={e=>update("company",e.target.value)} className={inputCls}/>
                <select value={form.service} onChange={e=>update("service",e.target.value)} className={selectCls}><option>Financial Consulting</option><option>Management Consulting</option><option>Human Resource Consulting</option><option>Not sure yet</option></select>
                <textarea required rows={5} placeholder="Tell us about your situation — investment, financing, governance, HR, turnaround..." value={form.message} onChange={e=>update("message",e.target.value)} className="border px-3 py-3 text-[14px] outline-none w-full rounded-2xl border-amber-500/50"/>
              </>
            )}

            <button disabled={status === "sending"} className="bg-[#0A1628] text-white px-6 py-3 text-[13px] font-semibold flex items-center justify-center gap-2 rounded-full border-2 border-[#0A1628] disabled:opacity-60 disabled:cursor-not-allowed hover:bg-[#E9C46A] hover:text-black hover:border-[#E9C46A] hover:scale-105 hover:cursor-pointer transition-all duration-200">
              {status === "sending" ? <><Loader2 size={15} className="animate-spin"/> Sending...</> : <>Send Request <Send size={15}/></>}
            </button>
            <p className="text-[12px] text-slate-500">Confidential. We sign annual statements of independence, conflict of interest & confidentiality.</p>
          </form>
        </div>
      </div>
    </div>
  );
}