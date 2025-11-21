import React, { useState } from 'react';
import { Calendar, Mail, Phone, Users, ChevronLeft, ChevronRight, Facebook, Instagram, Linkedin, Twitter, Menu, X, Send } from 'lucide-react';
import infusionLogo from './INFUSION Logo White Background Removed.png';

const bookedDates = ['2025-11-20', '2025-11-25', '2025-12-05', '2025-12-15', '2025-12-24', '2025-12-31'];

const pastEvents = [
  { id: 1, name: 'Corporate Gala 2025', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800', date: '2025-09-15', attendees: 250 },
  { id: 2, name: 'Tech Conference', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800', date: '2025-10-20', attendees: 500 },
  { id: 3, name: 'Wedding Celebration', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', date: '2025-08-12', attendees: 150 },
  { id: 4, name: 'Product Launch', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800', date: '2025-11-01', attendees: 300 }
];

const teamMembers = [
  { id: 1, name: 'Sarah Mitchell', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&auto=format&fit=crop&q=80', imagePosition: 'object-center', bio: 'Visionary leader with 15+ years in event management.', email: 'sarah@infusionevents.com', phone: '+44 20 7946 3456' },
  { id: 4, name: 'Marcus Thompson', role: 'Client Relations', image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&auto=format&fit=crop&q=80', imagePosition: 'object-center', bio: 'Building lasting relationships with clients.', email: 'marcus@infusionevents.com', phone: '+44 20 7946 3470' },
  { id: 2, name: 'James Rodriguez', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', bio: 'Award-winning designer bringing innovative concepts.', email: 'james@infusionevents.com', phone: '+44 20 7946 3457' },
  { id: 3, name: 'Emily Chen', role: 'Operations Manager', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400', bio: 'Master organizer ensuring flawless execution.', email: 'emily@infusionevents.com', phone: '+44 20 7946 3458' },
  { id: 5, name: 'Olivia Parker', role: 'Marketing Specialist', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', bio: 'Crafting compelling narratives for events.', email: 'olivia@infusionevents.com', phone: '+44 20 7946 3459' }
];

const blogPosts = [
  { id: 1, title: 'Annual Tech Summit 2025', date: '2025-11-05', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800', excerpt: 'Over 500 tech enthusiasts gathered...', content: 'Our team orchestrated the largest tech summit of the year.' },
  { id: 2, title: 'Holiday Gala December 2025', date: '2025-11-10', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800', excerpt: 'Join us for celebration...', content: 'Exclusive Holiday Gala featuring live entertainment.' },
  { id: 3, title: 'Corporate Gala Planning', date: '2025-10-28', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800', excerpt: 'Behind the scenes...', content: 'From venue selection to vendor coordination.' }
];

const EventCalendar = ({ onDateSelect, selectedDate, showBookedDates = true }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [hoveredDate, setHoveredDate] = useState(null);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return { daysInMonth: new Date(year, month + 1, 0).getDate(), firstDayOfMonth: new Date(year, month, 1).getDay() };
  };

  const { daysInMonth, firstDayOfMonth } = getDaysInMonth(currentDate);
  const today = new Date(2025, 10, 13); 
  today.setHours(0, 0, 0, 0);

  const isDateBooked = (date) => bookedDates.includes(`${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`);
  const isDatePast = (date) => new Date(currentDate.getFullYear(), currentDate.getMonth(), date) < today;
  
  const selectedISO = (() => {
    if (!selectedDate) return null;
    if (selectedDate.includes('/')) {
      const parts = selectedDate.split('/');
      if (parts.length === 3) return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
      return selectedDate;
    }
    return selectedDate;
  })();

  const isDateSelected = (date) => selectedISO === `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;

  const handleDateClick = (date) => {
    if (isDatePast(date) || (showBookedDates && isDateBooked(date))) return;
    const dd = String(date).padStart(2, '0');
    const mm = String(currentDate.getMonth() + 1).padStart(2, '0');
    const yyyy = currentDate.getFullYear();
    const display = `${dd}/${mm}/${yyyy}`;
    onDateSelect && onDateSelect(display);
  };

  return (
    <div className="bg-white rounded-none shadow-2xl p-6 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-stone-200">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-fuchsia-50 rounded-full transition-all duration-200 transform hover:scale-110 text-fuchsia-950">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h3 className="text-2xl font-serif font-bold text-fuchsia-950 tracking-wide uppercase">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-fuchsia-50 rounded-full transition-all duration-200 transform hover:scale-110 text-fuchsia-950">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-4 border-b border-amber-200 pb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-xs font-bold text-amber-600 py-2 uppercase tracking-widest">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-sm text-sm font-medium transition-all duration-300 transform font-serif
              ${isDateSelected(date) ? 'bg-fuchsia-950 text-amber-400 shadow-lg border border-amber-500' : ''} 
              ${locked ? 'bg-stone-100 text-stone-300 cursor-not-allowed' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-amber-50 text-fuchsia-900 scale-105' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-zinc-600 hover:bg-stone-50 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-1 w-1 h-1 bg-zinc-400 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-6 flex gap-6 text-xs text-zinc-500 justify-center uppercase tracking-widest">
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-stone-300 transform rotate-45"></div><span>Unavailable</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-fuchsia-950 transform rotate-45"></div><span>Selected</span></div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [formStep, setFormStep] = useState('calendar');
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', startTime: '', endTime: '', attendees: '', location: '', eventType: '', message: '' });
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedBlogPost, setSelectedBlogPost] = useState(null);

  const formatSelectedDate = (s) => {
    if (!s) return '';
    const parts = s.split('-');
    if (parts.length !== 3) return s;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  const handleFormSubmit = () => {
    if (!formData.fullName || !formData.email || !formData.phone || !formData.startTime || !formData.endTime || !formData.attendees || !formData.location || !formData.eventType) {
      alert('Please fill in all required fields.');
      return;
    }
    alert('Thank you! Your event booking has been received.');
    setFormData({ fullName: '', email: '', phone: '', startTime: '', endTime: '', attendees: '', location: '', eventType: '', message: '' });
    setSelectedDate(null);
    setFormStep('calendar');
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-zinc-800 selection:bg-fuchsia-900 selection:text-amber-400">
      {/* Navbar - Deep Plum */}
      <nav className="bg-fuchsia-950 shadow-xl sticky top-0 z-50 border-b border-amber-600/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-80 transition-opacity">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain" />
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-2 py-2 text-xs font-bold uppercase tracking-[0.2em] transition-all ${currentPage === p ? 'text-amber-400 border-b border-amber-400' : 'text-stone-300 hover:text-amber-100'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-amber-100 p-2 hover:bg-fuchsia-900 rounded transition-colors">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-fuchsia-950 px-4 py-6 space-y-4 border-t border-fuchsia-900">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-stone-200 hover:text-amber-400 hover:bg-fuchsia-900 uppercase tracking-widest text-sm font-serif">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen bg-stone-50">
          {/* Hero Section - Deep Plum with Gold Accents */}
          <div className="bg-fuchsia-950 text-stone-50 py-32 relative overflow-hidden">
             {/* Abstract Gold Gradient Overlay */}
             <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
             
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <h1 className="text-5xl md:text-8xl font-serif font-medium mb-8 leading-tight">
                Exquisite <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">Luxury</span><br />
                Events
              </h1>
              <p className="text-lg md:text-xl mb-12 text-stone-300 max-w-2xl mx-auto font-light tracking-wide">Curating timeless moments with sophistication and grandeur. Experience the pinnacle of event management.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-fuchsia-950 font-bold py-4 px-10 rounded-sm text-sm uppercase tracking-widest transition-all transform hover:-translate-y-1 shadow-[0_10px_20px_rgba(217,119,6,0.2)]">
                Inquire Now
              </button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="mb-24 text-center">
              <h2 className="text-4xl font-serif text-fuchsia-950 mb-6">The Art of Celebration</h2>
              <div className="flex justify-center items-center gap-4 mb-8">
                 <div className="h-[1px] w-16 bg-amber-400"></div>
                 <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
                 <div className="h-[1px] w-16 bg-amber-400"></div>
              </div>
              <p className="text-lg text-zinc-600 max-w-4xl mx-auto leading-relaxed font-light">INFUSION Events is synonymous with opulence and precision. From high-profile corporate galas to intimate, lavish weddings, we infuse every detail with gold-standard excellence.</p>
            </div>
            
            <div className="mb-24">
              <h2 className="text-3xl font-serif text-fuchsia-950 mb-12 text-center">Curated Portfolio</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-white shadow-lg hover:shadow-2xl transition-shadow duration-500 group cursor-pointer">
                    <div className="relative overflow-hidden h-80">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0" />
                      <div className="absolute inset-0 bg-fuchsia-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <span className="text-white border border-white px-6 py-2 uppercase tracking-widest text-xs hover:bg-white hover:text-fuchsia-950 transition-colors">View Details</span>
                      </div>
                    </div>
                    <div className="p-8 bg-white border-t-4 border-amber-500 relative">
                      <h3 className="font-serif text-xl text-fuchsia-950 mb-2">{e.name}</h3>
                      <p className="text-xs text-amber-600 uppercase tracking-widest font-bold">{new Date(e.date).getFullYear()} Collection</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-24 grid lg:grid-cols-2 gap-16 items-center bg-zinc-900 text-stone-50 p-12 md:p-20 rounded-sm shadow-2xl">
               <div>
                  <h2 className="text-4xl font-serif mb-6 text-amber-400">Secure Your Date</h2>
                  <p className="text-stone-400 font-light leading-relaxed mb-8">Our calendar is reserved for exclusive engagements. Please verify availability for your desired occasion.</p>
                  <ul className="space-y-4 mb-8 text-sm tracking-wide">
                    <li className="flex items-center text-stone-300"><div className="w-1 h-1 bg-amber-500 mr-4"></div>Private Consultations</li>
                    <li className="flex items-center text-stone-300"><div className="w-1 h-1 bg-amber-500 mr-4"></div>Bespoke Planning</li>
                    <li className="flex items-center text-stone-300"><div className="w-1 h-1 bg-amber-500 mr-4"></div>Global Execution</li>
                  </ul>
               </div>
               <div className="relative">
                 <div className="absolute -inset-4 border border-amber-500/30 rounded-sm"></div>
                 <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} />
               </div>
            </div>
            
            <div className="text-center">
              <h2 className="text-3xl font-serif text-fuchsia-950 mb-10">Connect With Us</h2>
              <div className="flex justify-center space-x-10 mb-12">
                <a href="#" className="text-zinc-400 hover:text-amber-600 transition-colors"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="text-zinc-400 hover:text-amber-600 transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-zinc-400 hover:text-amber-600 transition-colors"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="text-zinc-400 hover:text-amber-600 transition-colors"><Twitter className="w-6 h-6" /></a>
              </div>
              <button onClick={() => setCurrentPage('contact')} className="text-fuchsia-950 border-b border-fuchsia-950 pb-1 hover:text-amber-600 hover:border-amber-600 transition-all uppercase tracking-widest text-sm font-bold">
                Start The Conversation
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-stone-50 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif text-center mb-4 text-fuchsia-950">Request an Audience</h1>
            <p className="text-center text-zinc-500 mb-12 font-light uppercase tracking-widest text-sm">Begin your journey to an unforgettable event</p>
            
            {formStep === 'calendar' ? (
              <div className="bg-white p-12 shadow-xl border-t-4 border-amber-500">
                <p className="text-center text-fuchsia-950 mb-10 font-serif text-xl">Select a date for your engagement</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-white shadow-2xl p-12 border border-stone-100 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-fuchsia-900 via-amber-500 to-fuchsia-900"></div>
                  <div className="mb-10 border-b border-stone-100 pb-8 flex justify-between items-end">
                   <div>
                      <p className="text-xs text-amber-600 uppercase tracking-widest font-bold mb-2">Selected Date</p>
                      <p className="text-3xl font-serif text-fuchsia-950">{formatSelectedDate(selectedDate)}</p>
                   </div>
                   <button onClick={() => setFormStep('calendar')} className="text-zinc-400 hover:text-fuchsia-950 text-sm transition-colors flex items-center">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Change
                  </button>
                </div>
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Full Name</label>
                        <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" placeholder="Jane Doe" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Email Address</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" placeholder="jane@example.com" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Telephone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" placeholder="+44 20 0000 0000" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Guest Count</label>
                        <input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" placeholder="100" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Start Time</label>
                        <input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">End Time</label>
                        <input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" />
                    </div>
                  </div>
                   <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Event Type</label>
                        <select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif">
                           <option value="">Select an occasion...</option><option value="corporate">Corporate Gala</option><option value="wedding">Wedding</option><option value="birthday">Private Soiree</option><option value="conference">Symposium</option><option value="gala">Charity Ball</option><option value="other">Other</option>
                        </select>
                    </div>
                   <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Venue Location</label>
                        <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" placeholder="123 Luxury Lane" />
                    </div>
                   <div className="group">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Additional Details</label>
                        <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full py-3 border-b border-zinc-200 focus:border-amber-500 outline-none bg-transparent transition-all text-fuchsia-950 font-serif" placeholder="Describe your vision..."></textarea>
                    </div>
                  <button onClick={handleFormSubmit} className="w-full bg-fuchsia-950 hover:bg-fuchsia-900 text-white font-bold py-5 px-8 text-sm uppercase tracking-widest transition-all shadow-lg flex items-center justify-center mt-4">
                    Submit Request <Send className="w-4 h-4 ml-2 text-amber-500" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-stone-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif text-center mb-6 text-fuchsia-950">The Architects</h1>
            <p className="text-center text-zinc-500 text-sm uppercase tracking-widest mb-16">The visionaries behind the velvet rope</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white shadow-xl group">
            <div className="relative h-80 overflow-hidden">
                <img src={m.image} alt={m.name} className={`w-full h-full object-cover ${m.imagePosition || 'object-center'} grayscale group-hover:grayscale-0 transition-all duration-700`} />
                <div className="absolute inset-0 border-[12px] border-white/0 group-hover:border-white/10 transition-all duration-500"></div>
            </div>
                  <div className="p-8 text-center bg-zinc-900 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 w-12 h-1"></div>
                    <h3 className="text-2xl font-serif text-stone-50 mb-1">{m.name}</h3>
                    <p className="text-amber-500 font-bold mb-4 text-xs uppercase tracking-widest">{m.role}</p>
                    <p className="text-zinc-400 mb-8 text-sm font-light leading-relaxed">{m.bio}</p>
                    <div className="flex justify-center space-x-6">
                       <a href={`mailto:${m.email}`} className="text-stone-400 hover:text-amber-400 transition"><Mail className="w-4 h-4" /></a>
                       <a href="#" className="text-stone-400 hover:text-amber-400 transition"><Linkedin className="w-4 h-4" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-white border border-fuchsia-950 text-fuchsia-950 hover:bg-fuchsia-950 hover:text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-all">
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-stone-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif text-center mb-6 text-fuchsia-950">Our Expertise</h1>
            <p className="text-center text-zinc-500 text-sm uppercase tracking-widest mb-16">Services tailored for the elite</p>
            <div className="mb-20">
              <div className="relative bg-zinc-900 shadow-2xl">
                <div className="relative h-[500px]">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent flex items-end">
                    <div className="p-12 text-white w-full border-t border-white/10">
                      <h3 className="text-4xl font-serif mb-3">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-8 text-amber-400 text-sm uppercase tracking-widest">
                        <p className="flex items-center"><Calendar className="w-4 h-4 mr-2" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="flex items-center"><Users className="w-4 h-4 mr-2" />{pastEvents[carouselIndex].attendees} Guests</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-amber-600 text-white p-4 transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-amber-600 text-white p-4 transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Executive summits and galas of the highest caliber.' }, { title: 'Weddings', icon: '💒', desc: 'Fairytale unions designed with cinematic grandeur.' }, { title: 'Private', icon: '🎉', desc: 'Exclusive soirees for the most discerning hosts.' }].map((s, i) => (
                <div key={i} className="bg-white p-10 text-center shadow-lg hover:-translate-y-2 transition-transform duration-500 border-b-4 border-transparent hover:border-amber-500">
                  <div className="text-5xl mb-6 text-fuchsia-950">{s.icon}</div>
                  <h3 className="text-2xl font-serif text-fuchsia-950 mb-4">{s.title}</h3>
                  <p className="text-zinc-500 font-light leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-fuchsia-950 text-white hover:bg-amber-600 font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-xl">
                Begin Planning
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-stone-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif text-center mb-6 text-fuchsia-950">The Journal</h1>
            <p className="text-center text-zinc-500 text-sm uppercase tracking-widest mb-16">Chronicles of elegance</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-amber-600 hover:text-fuchsia-950 font-bold uppercase text-xs tracking-widest flex items-center mb-8 transition-colors">
                  <ChevronLeft className="w-4 h-4 mr-1" /> Return to Journal
                </button>
                <div className="bg-white shadow-2xl">
                  <div className="h-96 relative">
                      <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/20"></div>
                  </div>
          <div className="p-12">
            <p className="text-amber-600 font-bold mb-4 text-xs uppercase tracking-widest">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-serif text-fuchsia-950 mb-8">{selectedBlogPost.title}</h2>
                    <div className="w-20 h-1 bg-fuchsia-950 mb-8"></div>
                    <p className="text-zinc-600 text-lg leading-loose font-light">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white shadow-lg hover:shadow-2xl transition-all cursor-pointer group" onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-64 overflow-hidden relative">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                         <div className="absolute inset-0 bg-fuchsia-950/0 group-hover:bg-fuchsia-950/20 transition-colors"></div>
                      </div>
                      <div className="p-8">
                        <p className="text-amber-600 text-xs font-bold mb-3 uppercase tracking-widest">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-serif text-fuchsia-950 mb-4 group-hover:text-amber-600 transition-colors">{p.title}</h3>
                        <p className="text-zinc-400 mb-6 text-sm line-clamp-2 font-light">{p.excerpt}</p>
                        <span className="text-fuchsia-950 border-b border-amber-500 pb-1 text-xs uppercase tracking-widest font-bold">Read Article</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-zinc-900 text-stone-400 py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <div className="mb-8 flex justify-center">
               <img src={infusionLogo} alt="INFUSION" className="h-48 opacity-50" />
           </div>
          <p className="text-lg mb-2 font-serif text-stone-300">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-xs uppercase tracking-widest text-zinc-600">London • Paris • New York</p>
        </div>
      </footer>
    </div>
  );
};

export default App;