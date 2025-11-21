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
    <div className="bg-[#fdfbf7] rounded-lg shadow-md border border-stone-200 p-6 transition-all duration-300 hover:shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-stone-200 rounded-full transition-all duration-200 transform hover:scale-110">
          <ChevronLeft className="w-6 h-6 text-lime-900" />
        </button>
        <h3 className="text-xl font-serif font-bold text-lime-900 tracking-wide">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-stone-200 rounded-full transition-all duration-200 transform hover:scale-110">
          <ChevronRight className="w-6 h-6 text-lime-900" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-sm font-semibold text-stone-500 py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-md text-sm font-medium transition-all duration-200 transform 
              ${isDateSelected(date) ? 'bg-amber-600 text-white scale-105 shadow-md' : ''} 
              ${locked ? 'bg-stone-200 text-stone-400 cursor-not-allowed opacity-60' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-stone-200 text-lime-900 scale-110' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-stone-700 border border-stone-200 hover:border-amber-500 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-1 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-4 flex gap-4 text-xs text-stone-500 font-serif italic">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-stone-200 rounded-sm"></div><span>Unavailable</span></div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-amber-600 rounded-sm"></div><span>Selected</span></div>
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
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 selection:bg-amber-200">
      {/* Navbar - Olive Green */}
      <nav className="bg-lime-950 shadow-md sticky top-0 z-50 border-b-4 border-amber-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-90 transition-opacity">
               <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain sepia-[0.2]" />
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-3 py-2 text-sm font-medium font-serif tracking-widest uppercase transition-all ${currentPage === p ? 'text-amber-400 border-b-2 border-amber-400' : 'text-stone-300 hover:text-amber-100'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-stone-100 p-2 hover:bg-lime-900 rounded-lg">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-lime-900 px-4 py-4 space-y-2 border-t border-lime-800">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-stone-100 hover:bg-lime-800 rounded capitalize font-serif">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen bg-[#fcfbf9]">
          {/* Hero Section */}
          <div className="bg-stone-100 py-24 border-b border-stone-200 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-amber-700"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-lime-950">Timeless <span className="text-amber-600 italic">INFUSION</span> Events</h1>
              <p className="text-xl md:text-2xl mb-10 text-stone-600 max-w-3xl mx-auto font-light">Crafting memories with a touch of nostalgia and elegance. Experience the classic art of celebration.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-amber-600 hover:bg-amber-700 text-white font-serif font-bold py-4 px-10 rounded-sm text-lg transition-all transform hover:-translate-y-1 shadow-md">Begin Your Journey</button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-serif font-bold text-lime-950 mb-6">Our Heritage</h2>
              <div className="w-16 h-1 bg-rose-400 mx-auto mb-8"></div>
              <p className="text-lg text-stone-600 max-w-4xl mx-auto leading-relaxed">INFUSION Events brings a curated, vintage sensibility to modern gatherings. We believe in muted tones, rich textures, and the lasting power of a well-told story.</p>
            </div>
            
            <div className="mb-16">
              <h2 className="text-4xl font-serif font-bold text-lime-950 mb-10 text-center">Past Occasions</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-white rounded-sm shadow-md overflow-hidden transform hover:scale-105 transition-all hover:shadow-lg cursor-pointer group border border-stone-200">
                    <div className="relative overflow-hidden h-64">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 sepia brightness-90 contrast-125" />
                      <div className="absolute bottom-0 left-0 right-0 bg-lime-950/80 p-3 translate-y-full group-hover:translate-y-0 transition-transform">
                        <p className="text-amber-100 text-xs uppercase tracking-widest text-center">{new Date(e.date).toLocaleDateString('en-GB')}</p>
                      </div>
                    </div>
                    <div className="p-5 bg-[#fdfbf7]">
                      <h3 className="font-serif font-bold text-xl text-lime-900 mb-2">{e.name}</h3>
                      <p className="text-sm text-stone-500 font-medium"><Users className="w-4 h-4 inline mr-1 text-rose-500" />{e.attendees} Guests</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-16 bg-white p-10 rounded-sm shadow-sm border border-stone-200">
              <h2 className="text-4xl font-serif font-bold text-lime-950 mb-8 text-center">Availability</h2>
                <div className="max-w-2xl mx-auto"><EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} /></div>
            </div>
            
            <div className="bg-lime-950 text-stone-100 rounded-sm shadow-lg p-12 text-center relative">
               <div className="absolute top-4 left-4 w-full h-full border border-amber-700 pointer-events-none transform translate-x-2 translate-y-2"></div>
              <h2 className="text-3xl font-serif font-bold mb-6 text-amber-50">Correspond With Us</h2>
              <div className="flex justify-center space-x-8 mb-8">
                <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors"><Facebook className="w-8 h-8" /></a>
                <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors"><Instagram className="w-8 h-8" /></a>
                <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors"><Linkedin className="w-8 h-8" /></a>
                <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors"><Twitter className="w-8 h-8" /></a>
              </div>
              <div>
                <button onClick={() => setCurrentPage('contact')} className="bg-stone-100 text-lime-950 hover:bg-amber-50 font-bold py-3 px-8 rounded-sm transition-all shadow-md font-serif">
                  <Mail className="w-5 h-5 inline mr-2 text-rose-500" />Inquire Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-[#fcfbf9] py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif font-bold text-center mb-8 text-lime-950">Reserve Your Date</h1>
            {formStep === 'calendar' ? (
              <div>
                <p className="text-center text-stone-600 mb-10 text-lg italic font-serif">"To achieve great things, two things are needed; a plan, and not quite enough time."</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-white rounded-sm shadow-lg p-8 border border-stone-200 relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-lime-900 via-amber-600 to-rose-500"></div>
                  <div className="mb-8 border-b border-stone-200 pb-6">
                  <button onClick={() => setFormStep('calendar')} className="text-rose-600 hover:text-rose-700 font-bold uppercase text-xs tracking-widest flex items-center transition-all">
                    <ChevronLeft className="w-4 h-4 mr-1" />Return to Calendar
                  </button>
                  <p className="text-lg text-stone-600 mt-4 font-serif">Selected Date: <span className="font-bold text-lime-900 bg-stone-100 px-3 py-1">{formatSelectedDate(selectedDate)}</span></p>
                </div>
                <div className="space-y-6">
                  <div><label className="block text-lime-900 font-bold mb-2 font-serif">Full Name *</label><input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="Jane Doe" /></div>
                    <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-lime-900 font-bold mb-2 font-serif">Email *</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="jane@example.com" /></div>
                    <div><label className="block text-lime-900 font-bold mb-2 font-serif">Phone *</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="+44 20 7946 0000" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-lime-900 font-bold mb-2 font-serif">Start Time *</label><input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" /></div>
                    <div><label className="block text-lime-900 font-bold mb-2 font-serif">End Time *</label><input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-lime-900 font-bold mb-2 font-serif">Attendees *</label><input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="50" /></div>
                    <div><label className="block text-lime-900 font-bold mb-2 font-serif">Event Type *</label><select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all">
                      <option value="">Select type</option><option value="corporate">Corporate Event</option><option value="wedding">Wedding</option><option value="birthday">Birthday</option><option value="conference">Conference</option><option value="gala">Gala</option><option value="other">Other</option>
                    </select></div>
                  </div>
                  <div><label className="block text-lime-900 font-bold mb-2 font-serif">Location *</label><input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="123 Vintage Lane" /></div>
                  <div><label className="block text-lime-900 font-bold mb-2 font-serif">Notes</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full px-4 py-3 bg-[#fdfbf7] border border-stone-300 rounded-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="Tell us about your vision..."></textarea></div>
                  <button onClick={handleFormSubmit} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-sm transition-all shadow-md flex items-center justify-center font-serif">
                    <Send className="w-5 h-5 mr-2" />Post Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-[#fcfbf9] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif font-bold text-center mb-4 text-lime-950">The Collective</h1>
            <p className="text-center text-stone-600 text-lg mb-12 max-w-2xl mx-auto italic">Dedicated to the art of hospitality.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white rounded-sm shadow-sm overflow-hidden transform hover:scale-105 transition-all border border-stone-200">
            <div className="p-4 pb-0 bg-stone-100">
                 <img src={m.image} alt={m.name} className={`w-full h-64 object-cover sepia-[0.3] contrast-110 ${m.imagePosition || 'object-center'} border border-stone-300`} />
            </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-lime-900 mb-1 font-serif">{m.name}</h3>
                    <p className="text-rose-500 font-bold mb-3 text-xs uppercase tracking-widest">{m.role}</p>
                    <p className="text-stone-600 mb-6 font-light leading-relaxed">{m.bio}</p>
                    <div className="space-y-2 mb-6 border-t border-stone-100 pt-4">
                      <a href={`mailto:${m.email}`} className="flex items-center justify-center text-stone-500 hover:text-amber-600 transition text-sm font-serif"><Mail className="w-4 h-4 mr-2" />{m.email}</a>
                      <a href={`tel:${m.phone.replace(/[^+\d]/g,'')}`} className="flex items-center justify-center text-stone-500 hover:text-amber-600 transition text-sm font-serif"><Phone className="w-4 h-4 mr-2" />{m.phone}</a>
                    </div>
                    <div className="flex justify-center space-x-4">
                      <a href="#" className="text-stone-400 hover:text-lime-800 transition"><Linkedin className="w-5 h-5" /></a>
                      <a href="#" className="text-stone-400 hover:text-lime-800 transition"><Twitter className="w-5 h-5" /></a>
                      <a href="#" className="text-stone-400 hover:text-lime-800 transition"><Instagram className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-lime-900 hover:bg-lime-800 text-stone-100 font-bold py-4 px-8 rounded-sm transition-all transform hover:scale-105 shadow-lg font-serif">
                <Mail className="w-5 h-5 inline mr-2 text-amber-400" />Contact Us
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-[#fcfbf9] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif font-bold text-center mb-4 text-lime-950">Services</h1>
            <p className="text-center text-stone-600 text-lg mb-12">Tailored experiences for every occasion.</p>
            <div className="mb-16">
              <div className="relative bg-white rounded-sm shadow-lg overflow-hidden border border-stone-200 p-2">
                <div className="relative h-96 bg-stone-800">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover opacity-75 sepia-[0.4]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-lime-950 to-transparent flex items-end">
                    <div className="p-10 text-white w-full">
                      <h3 className="text-4xl font-serif font-bold mb-2 text-amber-50">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-6 text-stone-200">
                        <p className="text-lg flex items-center"><Calendar className="w-5 h-5 mr-2 text-rose-400" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="text-lg flex items-center"><Users className="w-5 h-5 mr-2 text-rose-400" />{pastEvents[carouselIndex].attendees} Guests</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-stone-100/80 hover:bg-white p-3 rounded-full transition shadow-md text-lime-900 border border-stone-300">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-stone-100/80 hover:bg-white p-3 rounded-full transition shadow-md text-lime-900 border border-stone-300">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Distinguished professional gatherings.' }, { title: 'Weddings', icon: '💒', desc: 'Romantic unions with vintage charm.' }, { title: 'Private', icon: '🎉', desc: 'Intimate celebrations of life.' }].map((s, i) => (
                <div key={i} className="bg-white rounded-sm shadow-md p-10 text-center transform hover:scale-105 transition border-t-4 border-amber-600 group">
                  <div className="text-5xl mb-6 text-lime-900 group-hover:scale-110 transition-transform">{s.icon}</div>
                  <h3 className="text-2xl font-bold text-lime-950 mb-4 font-serif">{s.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 px-10 rounded-sm transition-all transform hover:scale-105 shadow-lg font-serif">
                <Mail className="w-5 h-5 inline mr-2" />Start Planning
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-[#fcfbf9] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-serif font-bold text-center mb-4 text-lime-950">The Journal</h1>
            <p className="text-center text-stone-600 text-lg mb-12 italic">Reflections and stories from our events.</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-amber-700 hover:text-amber-800 font-bold uppercase text-xs tracking-widest flex items-center mb-6">
                  <ChevronLeft className="w-4 h-4 mr-1" />Back to Journal
                </button>
                <div className="bg-white rounded-sm shadow-xl overflow-hidden border border-stone-200">
                  <div className="relative h-96">
                     <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover sepia-[0.2]" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
          <div className="p-10">
            <p className="text-rose-500 font-bold mb-3 text-sm uppercase tracking-widest">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-serif font-bold text-lime-950 mb-6">{selectedBlogPost.title}</h2>
                    <div className="w-20 h-1 bg-amber-400 mb-8"></div>
                    <p className="text-stone-700 text-lg leading-loose font-light">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white rounded-sm shadow-md overflow-hidden transform hover:scale-105 transition cursor-pointer border border-stone-200 group" onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-56 overflow-hidden relative">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover sepia-[0.2] group-hover:sepia-0 transition-all duration-500" />
                      </div>
                      <div className="p-6 bg-[#fdfbf7]">
                        <p className="text-rose-500 text-xs font-bold mb-2 uppercase tracking-widest">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-bold text-lime-900 mb-3 font-serif group-hover:text-amber-700 transition-colors">{p.title}</h3>
                        <p className="text-stone-500 mb-4 text-sm leading-relaxed">{p.excerpt}</p>
                        <span className="text-lime-900 font-bold text-xs uppercase tracking-widest border-b border-amber-500 pb-1 hover:text-amber-600 transition-colors">Read Story</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-lime-950 text-stone-300 py-12 border-t-4 border-amber-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <img src={infusionLogo} alt="INFUSION" className="h-48 mx-auto mb-6 opacity-70 sepia" />
          <p className="text-lg mb-2 font-serif text-amber-100">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-xs uppercase tracking-widest text-stone-500">Est. 2010</p>
        </div>
      </footer>
    </div>
  );
};

export default App;