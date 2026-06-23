import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MapPin, Clock, Calendar, Check, Send, Sparkles, Map } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2 Guests",
    date: "",
    time: "",
    specialRequest: "",
  });

  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert("Please fill in all core fields to reserve your frame.");
      return;
    }

    const refCode = "MADC-" + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(refCode);

    // Create a series of cinematic logging comments to emulate an organic backend confirmation
    setLogs([
      "INITIALIZING RESERVATION SEQUENCE...",
      `ALLOCATING COZY CORNER FOR ${formData.guests.toUpperCase()}...`,
      `VERIFYING SCHEDULE FOR ${formData.date} AT ${formData.time}...`,
      "ESTABLISH CHAI STEWARD FRAME...",
      `RESERVATION SECURED SUCCESSFULLY UNDER REF: ${refCode}`
    ]);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      guests: "2 Guests",
      date: "",
      time: "",
      specialRequest: "",
    });
    setBookingRef(null);
    setLogs([]);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full bg-gradient-to-b from-[#120e0a] to-[#0a0806] py-24 px-6 sm:px-12 md:px-20 overflow-hidden border-b border-[#d4af37]/15"
    >
      {/* Background backing spot */}
      <div className="absolute left-1/3 top-1/2 w-[40vw] h-[40vw] radial-glow z-0 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start z-10 relative">
        
        {/* Contact Info & Virtual Map Grid Column (Left Side) - Col: 6 */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] text-[#d4af37] uppercase block">
              — SCENE IX: THE SANCTUARY
            </span>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-light text-[#eaddca] tracking-wide">
              Majhe Aalea Da Cafe
            </h2>
            <p className="font-serif text-lg text-[#d4af37] italic font-light">
              Bathinda, Punjab
            </p>
          </div>

          {/* Core Info list */}
          <div className="space-y-6 pt-6 border-t border-[#d4af37]/15">
            
            {/* Address */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-none border border-[#d4af37]/30 bg-[#0a0806] flex items-center justify-center text-[#d4af37] flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase">THE PINPOINT</h4>
                <p className="font-serif text-lg text-[#eaddca] font-light leading-snug">
                  No. 9A, Gali, Ajit Road,
                  <br />
                  Bathinda, Punjab 151001
                </p>
                <span className="inline-block text-[11px] text-[#eaddca]/50 font-sans mt-0.5">Dine-In • Delivery Available</span>
              </div>
            </div>

            {/* Timings */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-none border border-[#d4af37]/30 bg-[#0a0806] flex items-center justify-center text-[#d4af37] flex-shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase">THE SEQUENCE</h4>
                <p className="font-serif text-xl text-[#d4af37] font-light">Open 24 Hours</p>
                <p className="text-[11.5px] text-[#eaddca]/60 font-light max-w-sm">
                  Whether you seek the solace of Masala Chai at 3 AM or a heavy sourdough burger in the noon sun, we are here.
                </p>
              </div>
            </div>

            {/* Helpline Line */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-none border border-[#d4af37]/30 bg-[#0a0806] flex items-center justify-center text-[#d4af37] flex-shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase">THE HELPLINE PHONE</h4>
                <p className="font-serif text-xl font-light text-[#eaddca] hover:text-[#d4af37] transition-colors">
                  <a href="tel:+918872000137">+91 88720 00137</a>
                </p>
                <span className="inline-block text-[11px] text-[#eaddca]/50 font-sans">Reservations / Inquiries</span>
              </div>
            </div>

          </div>

          {/* Highly stylized luxurious SVG local map block */}
          <div className="relative border border-[#d4af37]/20 p-2 rounded-none bg-[#0a0806]">
            <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-[#0a0806]/95 border border-[#d4af37]/30 px-3 py-1 text-[8.5px] font-mono tracking-widest text-[#d4af37] uppercase rounded-none">
              <Map className="w-3 h-3 text-[#d4af37]" /> Ajit Road Street Guide
            </div>

            {/* Custom high end retro styled SVG map vector diagram */}
            <div className="w-full aspect-[16/9] bg-[#0c0806] rounded-none relative overflow-hidden flex items-center justify-center">
              
              {/* Grid backdrop */}
              <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Path lines */}
              <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                {/* Horizontal main roads */}
                <line x1="0" y1="120" x2="600" y2="120" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="3,3" />
                <line x1="0" y1="210" x2="600" y2="210" stroke="#d4af37" strokeWidth="1" />
                {/* Vertical crossing streets */}
                <line x1="160" y1="0" x2="160" y2="350" stroke="#d4af37" strokeWidth="1" />
                <line x1="380" y1="0" x2="380" y2="350" stroke="#d4af37" strokeWidth="2" />
                <line x1="480" y1="0" x2="480" y2="350" stroke="#d4af37" strokeWidth="1" strokeDasharray="4,4" />
                
                {/* Text Labels */}
                <text x="390" y="50" fill="#aa8522" fontSize="9" fontFamily="monospace" letterSpacing="1">AJIT ROAD</text>
                <text x="40" y="110" fill="#aa8522" fontSize="9" fontFamily="monospace" letterSpacing="1">GALI 9A</text>
                <text x="40" y="200" fill="#aa8522" fontSize="9" fontFamily="monospace" letterSpacing="1">100 FEET ROAD</text>
              </svg>

              {/* Glowing Map Pin Target with Pulse */}
              <div className="absolute top-[120px] left-[380px] -translate-x-[4px] -translate-y-[4px] z-20 flex flex-col items-center">
                <span className="w-3 h-3 bg-[#d4af37] rounded-none rotate-45 animate-ping absolute" />
                <span className="w-3 h-3 bg-[#d4af37] border border-white rounded-none rotate-45 relative z-10" />
                
                <div className="bg-[#0a0806] border border-[#d4af37]/35 text-[9px] text-[#eaddca] font-cinzel px-2.5 py-1.5 rounded-none shadow-2xl mt-2 whitespace-nowrap">
                  <strong>MAJHE AALEA CAFE</strong>
                  <br />
                  <span className="text-[7.5px] font-mono text-[#d4af37]/65">STATION GALI 9A</span>
                </div>
              </div>
            </div>

            {/* Google Maps External redirection click */}
            <a
              href="https://maps.google.com/?q=Majhe+Aalea+Da+Cafe,+Ajit+Road,+Bathinda"
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 right-4 bg-[#d4af37] hover:bg-[#eaddca] text-black border border-[#d4af37]/30 shadow-lg px-4 py-2 font-sans text-[9px] tracking-widest font-semibold rounded-none transition-all cursor-pointer"
            >
              LAUNCH GOOGLE MAPS
            </a>
          </div>

        </div>

        {/* Cinematic Booking Frame - Col: 6 */}
        <div id="book" className="lg:col-span-6 w-full relative">
          <div className="border border-[#d4af37]/20 p-6 sm:p-8 rounded-none bg-[#0a0806] shadow-2xl relative">
            
            {/* Corner visual aids */}
            <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-[#d4af37]/30" />
            <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-[#d4af37]/30" />
            <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-[#d4af37]/30" />
            <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-[#d4af37]/30" />

            <AnimatePresence mode="wait">
              {!bookingRef ? (
                /* RESERVATION FORM */
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-[0.25em] text-[#d4af37]/80 block uppercase">
                      SECURE SCREEN TIME
                    </span>
                    <h3 className="font-cinzel text-2xl sm:text-3xl font-light text-[#eaddca] tracking-wide">
                      Reserve A Corner
                    </h3>
                    <p className="text-[11.5px] text-[#eaddca]/50 font-sans leading-relaxed">
                      Assure your quiet space in Punjab's premium sanctuary. There are no fees to reserve.
                    </p>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    
                    {/* Name input */}
                    <div className="space-y-1">
                      <label className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                        Guest Identity Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g., Ankit Kukkar"
                        className="w-full bg-[#120e0a] border border-[#d4af37]/25 text-[#eaddca] rounded-none py-2.5 px-3 font-serif text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone contact */}
                      <div className="space-y-1">
                        <label className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                          Direct Callback Pin
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="+91 _____-_____"
                          className="w-full bg-[#120e0a] border border-[#d4af37]/25 text-[#eaddca] rounded-none py-2.5 px-3 font-mono text-xs focus:outline-none focus:border-[#d4af37] transition-colors"
                        />
                      </div>

                      {/* Guest list size */}
                      <div className="space-y-1">
                        <label className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                          Frame Size
                        </label>
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          className="w-full bg-[#120e0a] border border-[#d4af37]/25 text-[#eaddca] rounded-none py-2.5 px-3 font-serif text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                        >
                          <option>1 Guest</option>
                          <option>2 Guests</option>
                          <option>4 Guests</option>
                          <option>6 Guests</option>
                          <option>Family Lounge (8+)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date selection */}
                      <div className="space-y-1">
                        <label className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                          Schedule Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-[#120e0a] border border-[#d4af37]/25 text-[#eaddca] rounded-none py-2.5 px-3 font-mono text-xs focus:outline-none focus:border-[#d4af37] transition-colors text-[#eaddca]/80"
                        />
                      </div>

                      {/* Clock timing */}
                      <div className="space-y-1">
                        <label className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                          Desired Hour
                        </label>
                        <input
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-[#120e0a] border border-[#d4af37]/25 text-[#eaddca] rounded-none py-2.5 px-3 font-mono text-xs focus:outline-none focus:border-[#d4af37] transition-colors text-[#eaddca]/80"
                        />
                      </div>
                    </div>

                    {/* Special notes */}
                    <div className="space-y-1">
                      <label className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                        Special Prologue Notes (Optional)
                      </label>
                      <textarea
                        name="specialRequest"
                        value={formData.specialRequest}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="e.g., quiet corner away from the bar, double spiced masala, cold rain seating..."
                        className="w-full bg-[#120e0a] border border-[#d4af37]/25 text-[#eaddca] rounded-none py-2 px-3 font-serif text-sm focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#d4af37] hover:bg-[#eaddca] text-black py-3.5 font-medium tracking-[0.3em] font-sans text-[10px] rounded-none transition-all duration-300 shadow-xl cursor-pointer uppercase flex items-center justify-center gap-2 mt-4 hover:text-black"
                      id="book_submit_btn"
                    >
                      <Calendar className="w-3.5 h-3.5" /> SECURE RESERVATION FRAME
                    </button>
                    
                  </form>
                </motion.div>
              ) : (
                /* SUCCESS SCREEN */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-8"
                >
                  <div className="flex justify-center">
                    <div className="w-14 h-14 rounded-none bg-[#d4af37]/15 border-2 border-[#d4af37] flex items-center justify-center text-[#d4af37] relative">
                      <Check className="w-6 h-6 animate-pulse" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase block">RESERVATION ASSURED</span>
                    <h3 className="font-cinzel text-3xl font-light text-[#eaddca]">We Wait Your Coming</h3>
                    <p className="text-[12px] text-[#eaddca]/70 font-sans max-w-sm mx-auto leading-relaxed">
                      A cozy frame has been locked in for <strong>{formData.name}</strong> ({formData.guests}) on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
                    </p>
                  </div>

                  {/* Cinema Style Ticket Code */}
                  <div className="mx-auto max-w-xs border border-dashed border-[#d4af37]/30 bg-[#120e0a] p-4 rounded-none space-y-3 font-mono text-[9px] text-[#eaddca]/80 leading-relaxed">
                    <p className="text-[10px] text-[#d4af37] uppercase tracking-[0.2em] relative">
                      ADMIT {formData.guests.toUpperCase()}
                    </p>
                    <div className="border-t border-[#d4af37]/10 pt-2 grid grid-cols-2 gap-2 text-left">
                      <div>
                        <span className="text-gray-500 text-[8px]">HOLDER</span>
                        <p className="font-serif text-[11px] text-white overflow-hidden text-ellipsis whitespace-nowrap">{formData.name}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 text-[8px]">PHONE CODE</span>
                        <p className="text-white text-[10px]">{formData.phone}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 text-[8px]">SCHEDULE DATE</span>
                        <p className="text-white text-[10px]">{formData.date}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 text-[8px]">ENTRY TIME</span>
                        <p className="text-white text-[10px]">{formData.time}</p>
                      </div>
                    </div>
                    <div className="border-t border-[#d4af37]/10 pt-2 text-center text-xs font-bold text-[#d4af37] tracking-widest">
                      {bookingRef}
                    </div>
                  </div>

                  {/* Developer Terminal logs simulation */}
                  <div className="bg-[#0b0806] border border-[#d4af37]/10 p-3 rounded-none text-left max-w-xs mx-auto">
                    <p className="text-[8px] font-mono text-[#d4af37]/60 uppercase tracking-widest pb-1 border-b border-[#d4af37]/5 mb-1.5 flex items-center justify-between">
                      <span>Server Sequence Logger</span>
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-none animate-ping" />
                    </p>
                    <div className="font-mono text-[7.5px] text-gray-500 space-y-1 max-h-[85px] overflow-auto">
                      {logs.map((log, i) => (
                        <p key={i} className={i === logs.length - 1 ? "text-[#d4af37]" : ""}>
                          &gt; {log}
                        </p>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="text-[10px] font-mono text-[#d4af37] hover:text-white uppercase tracking-widest underline underline-offset-4 cursor-pointer"
                  >
                    Configure Another Reservation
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
