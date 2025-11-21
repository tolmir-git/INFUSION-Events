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
    <div className="bg-zinc-900 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] border border-zinc-800 relative overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-purple-600"></div>
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-zinc-800 rounded-lg transition-all duration-200 transform hover:scale-110 group">
          <ChevronLeft className="w-6 h-6 text-cyan-400 group-hover:text-fuchsia-400" />
        </button>
        <h3 className="text-xl font-bold text-white tracking-wider">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-zinc-800 rounded-lg transition-all duration-200 transform hover:scale-110 group">
          <ChevronRight className="w-6 h-6 text-cyan-400 group-hover:text-fuchsia-400" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-sm font-semibold text-zinc-500 py-2 uppercase tracking-widest">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-lg text-sm font-bold transition-all duration-200 transform 
              ${isDateSelected(date) ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-black scale-105 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : ''} 
              ${locked ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-zinc-800 text-fuchsia-400 scale-110 shadow-md border border-fuchsia-500/50' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-zinc-900 text-zinc-300 border border-zinc-700 hover:border-cyan-500 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-1 w-1 h-1 bg-fuchsia-600 rounded-full shadow-[0_0_5px_#c026d3]"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-4 flex gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-zinc-700 rounded"></div><span>Booked</span></div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-cyan-500 rounded shadow-[0_0_5px_#06b6d4]"></div><span>Selected</span></div>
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
    <div className="min-h-screen bg-black text-white font-sans selection:bg-fuchsia-500 selection:text-white">
      {/* Navbar */}
      <nav className="bg-black/90 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.5)] sticky top-0 z-50 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-80 transition-opacity">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain" />
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-3 py-2 text-sm font-bold tracking-wider uppercase transition-all ${currentPage === p ? 'text-cyan-400 border-b-2 border-fuchsia-500 shadow-[0_4px_10px_-4px_#d946ef]' : 'text-zinc-400 hover:text-white hover:text-shadow-[0_0_8px_rgba(255,255,255,0.5)]'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2 hover:bg-zinc-800 rounded-lg">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-zinc-900 px-4 py-4 space-y-2 border-t border-zinc-800">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-zinc-300 hover:bg-zinc-800 hover:text-cyan-400 rounded uppercase tracking-wider font-bold">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen bg-black relative">
          {/* Background Glows */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px] pointer-events-none"></div>

          {/* Hero Section */}
          <div className="relative z-10 py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-5xl md:text-8xl font-extrabold mb-6 tracking-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500">FUTURE</span> OF
                <span className="block text-white mt-2">EVENTS</span>
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-zinc-400 max-w-3xl mx-auto font-light">Where technology meets creativity. We engineer unforgettable experiences.</p>
              <button onClick={() => setCurrentPage('contact')} className="group relative px-8 py-4 font-bold text-white transition-all duration-200 bg-transparent border-2 border-cyan-500 rounded-full hover:bg-cyan-500/10 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                <span className="relative z-10">INITIALIZE EVENT</span>
                <div className="absolute inset-0 h-full w-full rounded-full group-hover:animate-pulse bg-cyan-400/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold text-white mb-6 uppercase tracking-[0.2em]">Identity</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-fuchsia-500 mx-auto mb-8"></div>
              <p className="text-lg text-zinc-400 max-w-4xl mx-auto">INFUSION Events is a high-tech agency creating extraordinary experiences. From digital summits to immersive galas, we infuse every event with cutting-edge precision.</p>
            </div>
            
            <div className="mb-20">
              <h2 className="text-4xl font-bold text-white mb-10 text-center uppercase tracking-[0.2em]">Projects</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pastEvents.map(e => (
                  <div key={e.id} className="group bg-zinc-900 rounded-xl overflow-hidden transform hover:scale-105 transition-all hover:shadow-[0_0_25px_rgba(217,70,239,0.3)] border border-zinc-800 hover:border-fuchsia-500 cursor-pointer">
                    <div className="relative overflow-hidden h-48">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-100"></div>
                      <div className="absolute bottom-0 left-0 p-4 w-full">
                         <p className="text-cyan-400 text-xs font-bold mb-1 uppercase tracking-wider">{new Date(e.date).toLocaleDateString('en-GB')}</p>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-xl text-white mb-2 group-hover:text-fuchsia-400 transition-colors">{e.name}</h3>
                      <p className="text-sm text-zinc-500 flex items-center"><Users className="w-4 h-4 mr-2 text-zinc-600" />{e.attendees} units</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-20">
              <h2 className="text-4xl font-bold text-white mb-10 text-center uppercase tracking-[0.2em]">Schedule</h2>
                <div className="max-w-2xl mx-auto"><EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} /></div>
            </div>
            
            <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-10 border border-zinc-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-600/10 rounded-full blur-[64px]"></div>
              <h2 className="text-3xl font-bold text-white mb-8 text-center uppercase tracking-wider">Network Link</h2>
              <div className="flex justify-center space-x-8 mb-10">
                <a href="#" className="text-zinc-500 hover:text-cyan-400 transform hover:scale-125 transition-all hover:drop-shadow-[0_0_8px_#22d3ee]"><Facebook className="w-8 h-8" /></a>
                <a href="#" className="text-zinc-500 hover:text-fuchsia-500 transform hover:scale-125 transition-all hover:drop-shadow-[0_0_8px_#d946ef]"><Instagram className="w-8 h-8" /></a>
                <a href="#" className="text-zinc-500 hover:text-cyan-400 transform hover:scale-125 transition-all hover:drop-shadow-[0_0_8px_#22d3ee]"><Linkedin className="w-8 h-8" /></a>
                <a href="#" className="text-zinc-500 hover:text-purple-500 transform hover:scale-125 transition-all hover:drop-shadow-[0_0_8px_#a855f7]"><Twitter className="w-8 h-8" /></a>
              </div>
              <div className="text-center">
                <button onClick={() => setCurrentPage('contact')} className="bg-white text-black font-extrabold py-4 px-10 rounded-full hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]">
                  <Mail className="w-5 h-5 inline mr-2" />TRANSMIT INQUIRY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-black py-12 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h1 className="text-5xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 uppercase tracking-widest">System Entry</h1>
            {formStep === 'calendar' ? (
              <div>
                <p className="text-center text-zinc-400 mb-8 text-lg">Select temporal coordinates.</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-zinc-900/80 backdrop-blur-xl rounded-xl shadow-2xl p-8 border border-zinc-800">
                  <div className="mb-8 border-b border-zinc-800 pb-6">
                  <button onClick={() => setFormStep('calendar')} className="text-cyan-400 hover:text-cyan-300 font-bold uppercase text-sm tracking-wider flex items-center transition-all hover:-translate-x-1">
                    <ChevronLeft className="w-5 h-5 mr-1" />Re-calibrate Date
                  </button>
                  <p className="text-xl text-zinc-400 mt-4">Target: <span className="font-bold text-fuchsia-500 text-shadow-neon">{formatSelectedDate(selectedDate)}</span></p>
                </div>
                <div className="space-y-6">
                  <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">Identity *</label><input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all placeholder-zinc-700" placeholder="John Doe" /></div>
                    <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">Comms *</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all placeholder-zinc-700" placeholder="john@example.com" /></div>
                    <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">Signal *</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all placeholder-zinc-700" placeholder="+44 20 7946 0000" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">T-Minus *</label><input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all [color-scheme:dark]" /></div>
                    <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">T-Plus *</label><input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all [color-scheme:dark]" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">Capacity *</label><input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all placeholder-zinc-700" placeholder="50" /></div>
                    <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">Category *</label><select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all">
                      <option value="">Select type</option><option value="corporate">Corporate Event</option><option value="wedding">Wedding</option><option value="birthday">Birthday</option><option value="conference">Conference</option><option value="gala">Gala</option><option value="other">Other</option>
                    </select></div>
                  </div>
                  <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">Coordinates *</label><input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all placeholder-zinc-700" placeholder="123 Event Street" /></div>
                  <div><label className="block text-zinc-500 font-bold mb-2 text-xs uppercase tracking-widest">Data Packet</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full px-4 py-3 bg-black border border-zinc-700 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white transition-all placeholder-zinc-700" placeholder="Additional parameters..."></textarea></div>
                  <button onClick={handleFormSubmit} className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 px-8 rounded uppercase tracking-widest transition-all transform hover:scale-[1.02] shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center border border-cyan-400/30">
                    <Send className="w-5 h-5 mr-2" />Execute Protocol
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-black py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-600 uppercase tracking-widest">Operators</h1>
            <p className="text-center text-zinc-500 text-lg mb-12 max-w-2xl mx-auto font-mono">The neural network behind the operations</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-zinc-900 rounded-xl overflow-hidden transform hover:scale-105 transition-all border border-zinc-800 hover:border-purple-500 group shadow-lg">
            <div className="relative">
               <img src={m.image} alt={m.name} className={`w-full h-72 object-cover ${m.imagePosition || 'object-center'} grayscale group-hover:grayscale-0 transition-all duration-500`} />
               <div className="absolute inset-0 bg-purple-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
                  <div className="p-6 bg-zinc-900 border-t border-zinc-800">
                    <h3 className="text-2xl font-bold text-white mb-1">{m.name}</h3>
                    <p className="text-cyan-400 font-bold text-xs uppercase tracking-widest mb-3">{m.role}</p>
                    <p className="text-zinc-400 mb-6 text-sm">{m.bio}</p>
                    <div className="space-y-2 mb-6 border-t border-zinc-800 pt-4">
                      <a href={`mailto:${m.email}`} className="flex items-center text-zinc-500 hover:text-white transition font-mono text-xs"><Mail className="w-3 h-3 mr-2 text-fuchsia-500" />{m.email}</a>
                      <a href={`tel:${m.phone.replace(/[^+\d]/g,'')}`} className="flex items-center text-zinc-500 hover:text-white transition font-mono text-xs"><Phone className="w-3 h-3 mr-2 text-fuchsia-500" />{m.phone}</a>
                    </div>
                    <div className="flex space-x-4">
                      <a href="#" className="text-zinc-600 hover:text-cyan-400 transition"><Linkedin className="w-5 h-5" /></a>
                      <a href="#" className="text-zinc-600 hover:text-fuchsia-400 transition"><Twitter className="w-5 h-5" /></a>
                      <a href="#" className="text-zinc-600 hover:text-purple-400 transition"><Instagram className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-transparent border border-fuchsia-500 text-fuchsia-400 hover:bg-fuchsia-500 hover:text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-110 shadow-[0_0_15px_rgba(217,70,239,0.3)]">
                <Mail className="w-5 h-5 inline mr-2" />Connect To Operators
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-black py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase tracking-widest">Modules</h1>
            <p className="text-center text-zinc-500 text-lg mb-12 font-mono">Deployable event configurations</p>
            <div className="mb-16">
              <div className="relative bg-zinc-900 rounded-xl shadow-2xl overflow-hidden border border-zinc-800 group">
                <div className="relative h-96">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end">
                    <div className="p-10 text-white w-full">
                      <h3 className="text-4xl font-bold mb-4 text-cyan-400">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex items-center gap-8">
                        <p className="text-lg text-zinc-300 font-mono"><Calendar className="w-5 h-5 inline mr-2 text-fuchsia-500" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="text-lg text-zinc-300 font-mono"><Users className="w-5 h-5 inline mr-2 text-fuchsia-500" />{pastEvents[carouselIndex].attendees} UNITS</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-cyan-500 hover:text-black text-white p-3 rounded-full transition border border-zinc-700">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-cyan-500 hover:text-black text-white p-3 rounded-full transition border border-zinc-700">
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {pastEvents.map((_, i) => (<button key={i} onClick={() => setCarouselIndex(i)} className={`w-2 h-2 rounded-full transition-all ${i === carouselIndex ? 'bg-cyan-400 w-6 shadow-[0_0_10px_#22d3ee]' : 'bg-zinc-700'}`} />))}
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Professional conferences and galas' }, { title: 'Weddings', icon: '💒', desc: 'Magical celebrations' }, { title: 'Private', icon: '🎉', desc: 'Special celebrations' }].map((s, i) => (
                <div key={i} className="bg-zinc-900 rounded-xl p-8 text-center transform hover:scale-105 transition border border-zinc-800 hover:border-cyan-500 group hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                  <div className="text-6xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-300">{s.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-3 uppercase tracking-wider group-hover:text-cyan-400 transition-colors">{s.title}</h3>
                  <p className="text-zinc-500 font-mono text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 text-white font-bold py-4 px-8 rounded transition-all transform hover:scale-105 hover:shadow-[0_0_20px_rgba(192,38,211,0.5)]">
                <Mail className="w-5 h-5 inline mr-2" />Initialize Module
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-black py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 uppercase tracking-widest">Data Logs</h1>
            <p className="text-center text-zinc-500 text-lg mb-12 font-mono">System updates and insights</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-cyan-400 hover:text-white font-bold uppercase tracking-wider flex items-center mb-6 transition-colors">
                  <ChevronLeft className="w-5 h-5 mr-1" />Return to Logs
                </button>
                <div className="bg-zinc-900 rounded-xl shadow-2xl overflow-hidden border border-zinc-800">
                  <div className="relative h-96">
                     <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
                  </div>
          <div className="p-10 relative -mt-20">
            <p className="text-fuchsia-400 font-bold mb-2 font-mono text-sm">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-bold text-white mb-6">{selectedBlogPost.title}</h2>
                    <p className="text-zinc-300 text-lg leading-relaxed border-l-4 border-cyan-500 pl-6">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-zinc-900 rounded-xl overflow-hidden transform hover:scale-105 transition cursor-pointer border border-zinc-800 hover:border-cyan-500 group" onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-48 overflow-hidden relative">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all" />
                      </div>
                      <div className="p-6">
                        <p className="text-cyan-400 text-xs font-bold mb-2 font-mono">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-fuchsia-400 transition-colors">{p.title}</h3>
                        <p className="text-zinc-400 mb-4 text-sm">{p.excerpt}</p>
                        <span className="text-white font-bold text-xs uppercase tracking-widest border-b border-cyan-500 pb-1 hover:text-cyan-400 transition-colors">Access Log →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-black text-white py-12 border-t border-zinc-900 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={infusionLogo} alt="INFUSION" className="h-32 mx-auto mb-6 opacity-70 hover:opacity-100 transition-opacity" />
          <p className="text-lg mb-2 text-zinc-400 font-mono">© 2025 INFUSION Events. Systems Online.</p>
          <p className="text-zinc-600 text-xs uppercase tracking-widest">Engineered for Excellence</p>
        </div>
      </footer>
    </div>
  );
};

export default App;