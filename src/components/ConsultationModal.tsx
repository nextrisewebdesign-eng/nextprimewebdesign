import React, { useState } from 'react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    currentWebsite: '',
    industry: 'tech',
    urgency: 'immediately',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate elite submission behavior
    setTimeout(() => {
      const submissions = JSON.parse(localStorage.getItem('nextprime_leads') || '[]');
      const newLead = {
        ...formData,
        id: Date.now(),
        submittedAt: new Date().toISOString()
      };
      submissions.push(newLead);
      localStorage.setItem('nextprime_leads', JSON.stringify(submissions));

      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#060A18]/85 backdrop-blur-md cursor-pointer" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div 
        id="consultation-modal-card"
        className="relative w-full max-w-lg bg-bg-card rounded-2xl border border-border-card shadow-2xl overflow-hidden z-10 transform translate-y-0 opacity-100 transition-all duration-300"
      >
        {/* Glow Line decoration */}
        <div className="h-[3px] bg-gradient-to-r from-blue-primary via-blue-bright to-[#0D4ED8] w-full" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-text-secondary hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <div className="p-8">
          {!isSubmitted ? (
            <>
              <div className="mb-6">
                <span className="font-heading text-xs font-bold tracking-[2px] uppercase text-blue-primary">
                  Interactive Strategy Call
                </span>
                <h3 className="font-heading text-2xl font-extrabold text-white mt-2 leading-tight">
                  Book Your Project Pitch
                </h3>
                <p className="text-text-secondary text-sm mt-2">
                  Let's design a high-converting client machine for your business. No fluff, no pressure.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5" htmlFor="name">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#060A18] border border-border-card rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-primary transition-colors"
                    placeholder="e.g. Wilson Odhiambo"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#060A18] border border-border-card rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-primary transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5" htmlFor="business">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      required
                      id="business"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full bg-[#060A18] border border-border-card rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-primary transition-colors"
                      placeholder="Your Brand Name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5" htmlFor="industry">
                      Industry
                    </label>
                    <select
                      id="industry"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full bg-[#060A18] border border-border-card rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-primary transition-colors cursor-pointer"
                    >
                      <option value="luxury-hospitality">Luxury & Hospitality</option>
                      <option value="automotive">Automotive</option>
                      <option value="lifestyle-fitness">Fitness & Health</option>
                      <option value="tech">Technology / SaaS</option>
                      <option value="ngo">NGO / Social Impact</option>
                      <option value="other">Other High-Growth</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5" htmlFor="urgency">
                      Timeline Goal
                    </label>
                    <select
                      id="urgency"
                      value={formData.urgency}
                      onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                      className="w-full bg-[#060A18] border border-border-card rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-primary transition-colors cursor-pointer"
                    >
                      <option value="immediately">Immediately (1-4 weeks)</option>
                      <option value="next-month">In 1-2 months</option>
                      <option value="planning">Research / Planning phase</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5" htmlFor="notes">
                    Tell us briefly about your current bottleneck (Optional)
                  </label>
                  <textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={2}
                    className="w-full bg-[#060A18] border border-border-card rounded-lg p-4 text-white text-sm focus:outline-none focus:border-blue-primary transition-colors resize-none"
                    placeholder="What conversion problems are you experiencing right now?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-primary to-[#0D4ED8] hover:from-blue-bright hover:to-blue-primary text-white font-heading font-bold text-[15px] p-4 rounded-lg shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Locking in Strategy Call Slot...
                    </>
                  ) : (
                    'GET MY FREE STRATEGY CALL →'
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="py-6 text-center">
              <div className="w-16 h-16 bg-blue-subtle border border-blue-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-white leading-tight">
                Your Slot is Reserved!
              </h3>
              <p className="text-text-secondary text-sm mt-3 leading-relaxed max-w-sm mx-auto">
                Excellent decision, <strong className="text-white">{formData.name}</strong>. Our team is already reviewing <strong className="text-white">{formData.businessName}</strong>. Check your inbox coordinates at <strong className="text-white">{formData.email}</strong> to specify a direct live sync.
              </p>
              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    businessName: '',
                    currentWebsite: '',
                    industry: 'tech',
                    urgency: 'immediately',
                    notes: ''
                  });
                  onClose();
                }}
                className="mt-8 px-6 py-2.5 bg-blue-subtle hover:bg-blue-primary/20 text-text-blue hover:text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer"
              >
                Return to Site
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
