import React, { useState } from 'react';
import { Calendar, Mail, Phone, Users, ChevronLeft, ChevronRight, Facebook, Instagram, Linkedin, Twitter, Menu, X, Send, Smile, Star, Music } from 'lucide-react';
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
    <div className="bg-white rounded-3xl shadow-[0_10px_40px_rgba(6,182,212,0.15)] p-6 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(251,113,133,0.2)] border-4 border-cyan-100">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-yellow-100 rounded-full transition-all duration-200 transform hover:scale-110 text-cyan-500">
          <ChevronLeft className="w-8 h-8" />
        </button>
        <h3 className="text-2xl font-bold text-cyan-600 font-sans tracking-tight">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-yellow-100 rounded-full transition-all duration-200 transform hover:scale-110 text-cyan-500">
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-sm font-black text-yellow-400 py-2 uppercase tracking-wider">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-2xl text-base font-bold transition-all duration-300 transform 
              ${isDateSelected(date) ? 'bg-yellow-400 text-white scale-110 shadow-lg rotate-3' : ''} 
              ${locked ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-cyan-100 text-cyan-600 scale-110 -rotate-3' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-slate-600 border-2 border-slate-50 hover:border-cyan-200 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-2 right-2 w-2 h-2 bg-rose-400 rounded-full animate-pulse"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-4 flex gap-4 text-xs font-bold justify-center">
          <div className="flex items-center gap-1 text-rose-400"><div className="w-3 h-3 bg-rose-400 rounded-full"></div><span>Taken</span></div>
          <div className="flex items-center gap-1 text-yellow-500"><div className="w-3 h-3 bg-yellow-400 rounded-full"></div><span>Yours!</span></div>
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
    alert('Woohoo! Your party is in the works!');
    setFormData({ fullName: '', email: '', phone: '', startTime: '', endTime: '', attendees: '', location: '', eventType: '', message: '' });
    setSelectedDate(null);
    setFormStep('calendar');
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-cyan-50/50 font-sans text-slate-700">
      {/* Navbar - Playful White */}
      <nav className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b-4 border-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:scale-105 transition-transform">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain brightness-0 invert filter drop-shadow-md" style={{ filter: 'invert(63%) sepia(11%) saturate(2373%) hue-rotate(314deg) brightness(102%) contrast(101%)' }} /> 
              {/* Note: The filter attempts to make the white logo 'Coral' colored, though usually better to swap the image. For this I'll assume the white logo is fine or just display it as is, but let's use the text as a backup or overlay */}
             
            </button>
            <div className="hidden md:flex space-x-4">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-5 py-2 text-sm font-bold rounded-full transition-all capitalize ${currentPage === p ? 'bg-yellow-400 text-white shadow-lg rotate-1' : 'text-slate-500 hover:bg-cyan-50 hover:text-cyan-500'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-cyan-500 p-2 bg-cyan-50 rounded-xl hover:bg-cyan-100 transition-colors">
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white px-4 py-6 space-y-3 border-t border-cyan-100">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-3 bg-cyan-50 text-cyan-600 rounded-2xl font-bold capitalize hover:bg-yellow-100 hover:text-yellow-600 transition-colors">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen overflow-x-hidden">
          {/* Hero Section - Sunshine & Turquoise */}
          <div className="bg-yellow-300 py-28 relative">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/confetti-doodles.png')] opacity-20"></div>
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-rose-400 rounded-full blur-3xl opacity-50"></div>
             <div className="absolute bottom-0 left-10 w-40 h-40 bg-cyan-400 rounded-full blur-2xl opacity-50"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <h1 className="text-6xl md:text-8xl font-black mb-6 text-white drop-shadow-md tracking-tight transform -rotate-2">
                Let's Make <span className="text-cyan-500 bg-white px-4 rounded-2xl inline-block transform rotate-3 shadow-lg">Magic</span>
              </h1>
              <p className="text-xl md:text-2xl mb-12 text-slate-800/80 max-w-3xl mx-auto font-medium">We infuse joy, color, and creativity into every single event.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-rose-400 hover:bg-rose-500 text-white font-black py-5 px-12 rounded-full text-xl transition-all transform hover:scale-110 shadow-[0_10px_0px_rgb(225,29,72)] hover:shadow-[0_6px_0px_rgb(225,29,72)] active:translate-y-2 active:shadow-none flex items-center mx-auto gap-3">
                <Star className="w-6 h-6 fill-yellow-300 text-yellow-300" /> Let's Party!
              </button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="mb-24 text-center">
              <h2 className="text-5xl font-black text-cyan-500 mb-6">Who We Are</h2>
              <div className="flex justify-center gap-3 mb-8">
                 <div className="w-4 h-4 rounded-full bg-rose-400 animate-bounce" style={{animationDelay: '0s'}}></div>
                 <div className="w-4 h-4 rounded-full bg-yellow-400 animate-bounce" style={{animationDelay: '0.1s'}}></div>
                 <div className="w-4 h-4 rounded-full bg-cyan-400 animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium">INFUSION Events isn't your boring planner. We are a team of dreamers and doers who believe every celebration should pop with personality and fun!</p>
            </div>
            
            <div className="mb-24">
              <h2 className="text-4xl font-black text-rose-400 mb-12 text-center">Fun We've Had</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {pastEvents.map((e, index) => (
                  <div key={e.id} className={`bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 transition-all hover:shadow-2xl cursor-pointer group border-4 ${index % 2 === 0 ? 'border-cyan-200' : 'border-yellow-200'}`}>
                    <div className="relative overflow-hidden h-60">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:rotate-3 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                        <p className="text-white font-bold text-lg">{new Date(e.date).getFullYear()}</p>
                      </div>
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="font-black text-xl text-slate-700 mb-2 group-hover:text-rose-400 transition-colors">{e.name}</h3>
                      <div className="inline-block bg-yellow-100 px-3 py-1 rounded-full text-yellow-600 text-sm font-bold">
                        <Users className="w-4 h-4 inline mr-1" />{e.attendees} Friends
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-24 grid lg:grid-cols-2 gap-16 items-center bg-white p-12 rounded-[3rem] shadow-[0_15px_60px_rgba(0,0,0,0.05)] border-4 border-rose-100">
               <div className="order-2 lg:order-1">
                  <h2 className="text-4xl font-black mb-6 text-cyan-500">Save The Date!</h2>
                  <p className="text-slate-500 text-lg mb-8">Our calendar fills up faster than a piñata bursts! Pick your day and let's get this party started.</p>
                  <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-500"><Smile /></div>
                      <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-500"><Music /></div>
                      <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-500"><Star /></div>
                  </div>
               </div>
               <div className="order-1 lg:order-2 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                 <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} />
               </div>
            </div>
            
            <div className="text-center">
              <h2 className="text-3xl font-black text-slate-700 mb-8">Come Say Hi!</h2>
              <div className="flex justify-center gap-6 mb-12">
                <a href="#" className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl text-cyan-500 hover:scale-110 transition-all hover:-rotate-6"><Facebook className="w-8 h-8" /></a>
                <a href="#" className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl text-rose-400 hover:scale-110 transition-all hover:rotate-6"><Instagram className="w-8 h-8" /></a>
                <a href="#" className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl text-yellow-400 hover:scale-110 transition-all hover:-rotate-6"><Twitter className="w-8 h-8" /></a>
              </div>
              <button onClick={() => setCurrentPage('contact')} className="bg-cyan-400 hover:bg-cyan-500 text-white font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg">
                <Mail className="w-6 h-6 inline mr-2" />Drop Us A Note
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen py-20 bg-gradient-to-b from-cyan-50 to-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-6xl font-black text-center mb-4 text-rose-400">Let's Chat</h1>
            <p className="text-center text-slate-500 mb-12 text-lg font-medium">Tell us about your dream event!</p>
            
            {formStep === 'calendar' ? (
              <div className="bg-white p-8 rounded-[2rem] shadow-2xl shadow-cyan-100/50 border-4 border-yellow-100 text-center">
                <p className="text-2xl font-bold text-slate-700 mb-8">First, pick a fun date!</p>
                <div className="max-w-md mx-auto">
                    <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(251,113,133,0.15)] p-10 border-4 border-white relative">
                  <div className="absolute -top-6 -left-6 w-20 h-20 bg-yellow-300 rounded-full z-0"></div>
                  <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-cyan-300 rounded-full z-0"></div>
                  
                  <div className="relative z-10">
                    <div className="mb-8 flex justify-between items-center bg-cyan-50 p-4 rounded-2xl">
                        <div>
                            <p className="text-xs text-cyan-400 font-bold uppercase tracking-wider mb-1">You picked</p>
                            <p className="text-2xl font-black text-slate-700">{formatSelectedDate(selectedDate)}</p>
                        </div>
                        <button onClick={() => setFormStep('calendar')} className="bg-white text-rose-400 px-4 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-rose-50 transition-colors">
                            Change
                        </button>
                    </div>
                    
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">Your Name</label>
                            <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-yellow-400 rounded-2xl outline-none transition-all font-bold text-slate-700" placeholder="Super Star" />
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">Email</label>
                                <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-cyan-400 rounded-2xl outline-none transition-all font-bold text-slate-700" placeholder="hello@party.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">Phone</label>
                                <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-rose-400 rounded-2xl outline-none transition-all font-bold text-slate-700" placeholder="(555) 123-4567" />
                            </div>
                        </div>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">Start Time</label>
                                <input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-yellow-400 rounded-2xl outline-none transition-all font-bold text-slate-700" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">End Time</label>
                                <input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-cyan-400 rounded-2xl outline-none transition-all font-bold text-slate-700" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">What's the Vibe?</label>
                            <select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-rose-400 rounded-2xl outline-none transition-all font-bold text-slate-700 appearance-none cursor-pointer">
                                <option value="">Choose a party type...</option><option value="corporate">Corporate Bash</option><option value="wedding">Love Fest (Wedding)</option><option value="birthday">Birthday Bonanza</option><option value="conference">Smart People Gathering</option><option value="gala">Fancy Gala</option><option value="other">Something Wild!</option>
                            </select>
                        </div>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">Headcount</label>
                                <input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-yellow-400 rounded-2xl outline-none transition-all font-bold text-slate-700" placeholder="50" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">Where at?</label>
                                <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-cyan-400 rounded-2xl outline-none transition-all font-bold text-slate-700" placeholder="Party Central" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-400 mb-2 ml-4">Any wild ideas?</label>
                            <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="3" className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-rose-400 rounded-2xl outline-none transition-all font-bold text-slate-700" placeholder="Unicorns? Confetti cannons? Tell us!"></textarea>
                        </div>
                        
                        <button onClick={handleFormSubmit} className="w-full bg-yellow-400 hover:bg-yellow-500 text-white font-black py-5 rounded-2xl text-xl transition-all transform hover:-translate-y-1 shadow-[0_6px_0px_rgb(202,138,4)] hover:shadow-[0_8px_0px_rgb(202,138,4)] active:translate-y-1 active:shadow-none mt-6">
                            SEND IT! 🚀
                        </button>
                    </div>
                  </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-black text-center mb-6 text-cyan-500">Party Planners</h1>
            <p className="text-center text-slate-400 font-medium text-lg mb-16">The lovely humans behind the scenes</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
        {teamMembers.map((m, i) => (
          <div key={m.id} className={`bg-white rounded-[2.5rem] shadow-xl group hover:-translate-y-3 transition-transform duration-300 border-b-8 ${i % 2 === 0 ? 'border-rose-300' : 'border-cyan-300'}`}>
            <div className="p-6 pb-0">
                <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5]">
                    <img src={m.image} alt={m.name} className={`w-full h-full object-cover ${m.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-110`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-rose-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
            </div>
                  <div className="p-8 text-center">
                    <h3 className="text-2xl font-black text-slate-700 mb-1">{m.name}</h3>
                    <p className={`font-bold mb-4 text-sm uppercase tracking-wide ${i % 2 === 0 ? 'text-rose-400' : 'text-cyan-400'}`}>{m.role}</p>
                    <p className="text-slate-500 mb-6 font-medium">{m.bio}</p>
                    <div className="flex justify-center space-x-4">
                       <a href={`mailto:${m.email}`} className="bg-yellow-100 p-2 rounded-full text-yellow-500 hover:bg-yellow-200 transition"><Mail className="w-5 h-5" /></a>
                       <a href="#" className="bg-cyan-100 p-2 rounded-full text-cyan-500 hover:bg-cyan-200 transition"><Linkedin className="w-5 h-5" /></a>
                       <a href="#" className="bg-rose-100 p-2 rounded-full text-rose-500 hover:bg-rose-200 transition"><Instagram className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-slate-800 text-white hover:bg-rose-400 font-bold py-4 px-10 rounded-full transition-all transform hover:scale-110 shadow-xl">
                Join The Team
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-cyan-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-black text-center mb-6 text-rose-400">What We Do</h1>
            <p className="text-center text-slate-500 font-medium text-lg mb-20">Creating smiles, one event at a time</p>
            <div className="mb-20">
              <div className="relative bg-white rounded-[3rem] shadow-2xl p-4 border-4 border-white">
                <div className="relative h-[500px] rounded-[2.5rem] overflow-hidden">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-cyan-500/90 to-transparent p-12 text-white">
                      <h3 className="text-4xl font-black mb-2">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-6 font-bold">
                        <p className="flex items-center bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm"><Calendar className="w-5 h-5 mr-2" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="flex items-center bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm"><Users className="w-5 h-5 mr-2" />{pastEvents[carouselIndex].attendees} Party People</p>
                      </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white text-rose-400 p-4 rounded-full hover:bg-rose-400 hover:text-white transition-all shadow-lg hover:rotate-12">
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white text-rose-400 p-4 rounded-full hover:bg-rose-400 hover:text-white transition-all shadow-lg hover:-rotate-12">
                  <ChevronRight className="w-8 h-8" />
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Work hard, play harder!', color: 'bg-yellow-100 text-yellow-500' }, { title: 'Weddings', icon: '💒', desc: 'Happily ever after starts here.', color: 'bg-rose-100 text-rose-500' }, { title: 'Private', icon: '🎉', desc: 'Just because you deserve it.', color: 'bg-cyan-100 text-cyan-500' }].map((s, i) => (
                <div key={i} className="bg-white p-10 text-center rounded-[3rem] shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all border-4 border-transparent hover:border-white">
                  <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6 text-4xl ${s.color} shadow-inner`}>{s.icon}</div>
                  <h3 className="text-2xl font-black text-slate-700 mb-4">{s.title}</h3>
                  <p className="text-slate-500 font-medium">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-yellow-400 hover:bg-yellow-500 text-white font-black py-5 px-12 rounded-full text-xl transition-all transform hover:scale-110 shadow-[0_8px_20px_rgba(250,204,21,0.4)]">
                Start Planning Fun!
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-black text-center mb-6 text-yellow-400">Fun Stuff</h1>
            <p className="text-center text-slate-400 font-medium text-lg mb-16">Stories from our latest adventures</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="bg-cyan-100 text-cyan-600 px-6 py-3 rounded-full font-bold mb-8 flex items-center hover:bg-cyan-200 transition-colors w-fit">
                  <ChevronLeft className="w-5 h-5 mr-2" /> Back to Stories
                </button>
                <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border-4 border-cyan-50">
                  <div className="h-96 relative">
                      <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover" />
                  </div>
          <div className="p-12">
            <span className="bg-rose-100 text-rose-500 px-4 py-1 rounded-full text-sm font-black uppercase tracking-wide mb-6 inline-block">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</span>
                    <h2 className="text-4xl font-black text-slate-700 mb-8">{selectedBlogPost.title}</h2>
                    <p className="text-slate-500 text-lg leading-loose font-medium">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
                  {blogPosts.map((p, i) => (
                    <div key={p.id} className={`bg-white rounded-[2.5rem] shadow-lg hover:shadow-2xl transition-all cursor-pointer group border-b-8 ${i % 2 === 0 ? 'border-yellow-300' : 'border-rose-300'} hover:-translate-y-2`} onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-64 overflow-hidden relative rounded-t-[2.5rem]">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      </div>
                      <div className="p-8">
                        <p className="text-cyan-400 text-xs font-black mb-3 uppercase tracking-widest">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-black text-slate-700 mb-4 group-hover:text-cyan-500 transition-colors">{p.title}</h3>
                        <p className="text-slate-400 mb-6 text-sm font-medium">{p.excerpt}</p>
                        <span className="text-rose-400 font-bold border-b-2 border-rose-200 group-hover:border-rose-400 pb-1 transition-colors">Read More &rarr;</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-cyan-500 text-white py-16 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
           <div className="mb-8 flex justify-center">
               <img src={infusionLogo} alt="INFUSION" className="h-48 brightness-0 invert" />
           </div>
          <p className="text-xl mb-2 font-bold">© 2025 INFUSION Events. Let's Party!</p>
          <p className="text-cyan-200 font-medium text-sm">Made with ☀️ and 🌈.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;