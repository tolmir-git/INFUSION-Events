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
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-violet-100 p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-100 border border-violet-50">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-violet-100 rounded-full transition-all duration-200 transform hover:scale-110">
          <ChevronLeft className="w-6 h-6 text-violet-400" />
        </button>
        <h3 className="text-xl font-bold text-slate-600 tracking-wide">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-violet-100 rounded-full transition-all duration-200 transform hover:scale-110">
          <ChevronRight className="w-6 h-6 text-violet-400" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-sm font-semibold text-slate-400 py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200 transform 
              ${isDateSelected(date) ? 'bg-gradient-to-tr from-pink-300 to-violet-300 text-white scale-110 shadow-md' : ''} 
              ${locked ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-sky-100 text-sky-600 scale-110' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-slate-600 hover:bg-violet-50 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-2 w-1 h-1 bg-pink-300 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-4 flex gap-4 text-xs text-slate-400 justify-center">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-200 rounded-full"></div><span>Booked</span></div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-gradient-to-tr from-pink-300 to-violet-300 rounded-full"></div><span>Selected</span></div>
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 font-sans text-slate-600">
      {/* Navbar - Soft Pastel Gradient */}
      <nav className="bg-gradient-to-r from-violet-200 via-pink-200 to-sky-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-80 transition-opacity">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain drop-shadow-sm" />
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-4 py-2 text-sm font-semibold rounded-full transition-all capitalize ${currentPage === p ? 'bg-white text-violet-500 shadow-sm' : 'text-slate-600 hover:bg-white/50 hover:text-violet-500'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 p-2 hover:bg-white/30 rounded-lg">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/90 backdrop-blur-md px-4 py-4 space-y-2 border-t border-violet-100">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-slate-600 hover:bg-violet-50 rounded-lg capitalize font-medium">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen">
          {/* Hero Section */}
          <div className="bg-gradient-to-b from-violet-100/50 to-transparent py-24 relative overflow-hidden">
             {/* Decorative blobs */}
             <div className="absolute top-20 left-10 w-64 h-64 bg-teal-200/30 rounded-full blur-3xl -z-10"></div>
             <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-slate-700">Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">INFUSION</span> Events</h1>
              <p className="text-xl md:text-2xl mb-10 text-slate-500 max-w-3xl mx-auto font-light">Where dreams meet reality. We curate gentle, unforgettable experiences.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-sky-300 hover:bg-sky-400 text-white font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg shadow-sky-100">Start Planning</button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold text-slate-700 mb-6">Who We Are</h2>
              <div className="flex justify-center gap-2 mb-8">
                  <div className="w-8 h-2 bg-violet-300 rounded-full"></div>
                  <div className="w-8 h-2 bg-pink-300 rounded-full"></div>
                  <div className="w-8 h-2 bg-sky-300 rounded-full"></div>
              </div>
              <p className="text-lg text-slate-500 max-w-4xl mx-auto">INFUSION Events is about bringing a soft, personal touch to extraordinary experiences. From galas to intimate celebrations, we infuse every event with color and joy.</p>
            </div>
            
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-slate-700 mb-10 text-center">Our Portfolio</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-white rounded-3xl shadow-lg shadow-slate-100 overflow-hidden transform hover:scale-105 transition-all hover:shadow-xl hover:shadow-pink-100 cursor-pointer group">
                    <div className="relative overflow-hidden h-56">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-violet-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <p className="text-white text-sm font-bold drop-shadow-md">{new Date(e.date).toLocaleDateString('en-GB')}</p>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-lg text-slate-700 mb-2 group-hover:text-pink-500 transition-colors">{e.name}</h3>
                      <p className="text-sm text-slate-400"><Users className="w-4 h-4 inline mr-1 text-teal-400" />{e.attendees} guests</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-16 bg-white/60 backdrop-blur-sm p-10 rounded-3xl shadow-sm border border-white">
              <h2 className="text-4xl font-bold text-slate-700 mb-8 text-center">Availability</h2>
                <div className="max-w-2xl mx-auto"><EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} /></div>
            </div>
            
            <div className="bg-gradient-to-r from-violet-100 via-pink-100 to-sky-100 rounded-3xl shadow-lg p-12 text-center">
              <h2 className="text-3xl font-bold mb-8 text-slate-700">Let's Connect</h2>
              <div className="flex justify-center space-x-8 mb-10">
                <a href="#" className="bg-white p-3 rounded-full text-violet-400 hover:text-violet-600 hover:bg-violet-50 transform hover:scale-110 transition-all shadow-sm"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="bg-white p-3 rounded-full text-pink-400 hover:text-pink-600 hover:bg-pink-50 transform hover:scale-110 transition-all shadow-sm"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="bg-white p-3 rounded-full text-sky-400 hover:text-sky-600 hover:bg-sky-50 transform hover:scale-110 transition-all shadow-sm"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="bg-white p-3 rounded-full text-teal-400 hover:text-teal-600 hover:bg-teal-50 transform hover:scale-110 transition-all shadow-sm"><Twitter className="w-6 h-6" /></a>
              </div>
              <div>
                <button onClick={() => setCurrentPage('contact')} className="bg-white text-slate-600 hover:text-pink-500 font-bold py-3 px-8 rounded-full transition-all shadow-md hover:shadow-lg">
                  <Mail className="w-5 h-5 inline mr-2 text-pink-300" />Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen py-12 relative">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-sky-100/40 to-transparent rounded-full blur-3xl -z-10"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-8 text-slate-700">Plan Your Event</h1>
            {formStep === 'calendar' ? (
              <div>
                <p className="text-center text-slate-500 mb-8 text-lg">Select a date to begin your journey.</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl shadow-pink-100/50 p-8 border border-white">
                  <div className="mb-8 border-b border-slate-100 pb-6">
                  <button onClick={() => setFormStep('calendar')} className="text-pink-400 hover:text-pink-600 font-medium flex items-center transition-all hover:-translate-x-1">
                    <ChevronLeft className="w-5 h-5 mr-1" />Pick a Different Date
                  </button>
                  <p className="text-lg text-slate-500 mt-4">Selected Date: <span className="font-bold text-violet-500 bg-violet-50 px-3 py-1 rounded-full">{formatSelectedDate(selectedDate)}</span></p>
                </div>
                <div className="space-y-6">
                  <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Full Name *</label><input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-pink-200 transition-all text-slate-600" placeholder="Jane Doe" /></div>
                    <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Email *</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-sky-200 transition-all text-slate-600" placeholder="jane@example.com" /></div>
                    <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Phone *</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-teal-200 transition-all text-slate-600" placeholder="+44 20 7946 0000" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Start Time *</label><input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-violet-200 transition-all text-slate-600" /></div>
                    <div><label className="block text-slate-600 font-semibold mb-2 pl-1">End Time *</label><input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-violet-200 transition-all text-slate-600" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Attendees *</label><input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-pink-200 transition-all text-slate-600" placeholder="50" /></div>
                    <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Event Type *</label><select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-sky-200 transition-all text-slate-600">
                      <option value="">Select type</option><option value="corporate">Corporate Event</option><option value="wedding">Wedding</option><option value="birthday">Birthday</option><option value="conference">Conference</option><option value="gala">Gala</option><option value="other">Other</option>
                    </select></div>
                  </div>
                  <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Location *</label><input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-teal-200 transition-all text-slate-600" placeholder="123 Pastel Lane" /></div>
                  <div><label className="block text-slate-600 font-semibold mb-2 pl-1">Message</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:bg-white rounded-2xl focus:ring-0 focus:border-violet-200 transition-all text-slate-600" placeholder="Tell us your vision..."></textarea></div>
                  <button onClick={handleFormSubmit} className="w-full bg-gradient-to-r from-violet-300 to-pink-300 hover:from-violet-400 hover:to-pink-400 text-white font-bold py-4 px-8 rounded-2xl transition-all transform hover:scale-[1.02] shadow-md shadow-pink-100 flex items-center justify-center">
                    <Send className="w-5 h-5 mr-2" />Send Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-slate-700">Our Family</h1>
            <p className="text-center text-slate-500 text-lg mb-12 max-w-2xl mx-auto">The gentle hands behind every detail</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white rounded-3xl shadow-lg shadow-slate-100 overflow-hidden transform hover:scale-105 transition-all hover:shadow-pink-100 border border-slate-50">
            <div className="p-3 pb-0">
                 <img src={m.image} alt={m.name} className={`w-full h-64 object-cover rounded-2xl ${m.imagePosition || 'object-center'}`} />
            </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-slate-700 mb-1">{m.name}</h3>
                    <p className="text-violet-400 font-semibold mb-3 text-sm uppercase tracking-widest">{m.role}</p>
                    <p className="text-slate-500 mb-6 text-sm leading-relaxed">{m.bio}</p>
                    <div className="space-y-2 mb-6">
                      <a href={`mailto:${m.email}`} className="flex items-center justify-center text-slate-500 hover:text-pink-400 transition text-sm"><Mail className="w-4 h-4 mr-2" />{m.email}</a>
                      <a href={`tel:${m.phone.replace(/[^+\d]/g,'')}`} className="flex items-center justify-center text-slate-500 hover:text-pink-400 transition text-sm"><Phone className="w-4 h-4 mr-2" />{m.phone}</a>
                    </div>
                    <div className="flex justify-center space-x-4">
                      <a href="#" className="bg-sky-50 p-2 rounded-full text-sky-400 hover:bg-sky-100 transition"><Linkedin className="w-5 h-5" /></a>
                      <a href="#" className="bg-teal-50 p-2 rounded-full text-teal-400 hover:bg-teal-100 transition"><Twitter className="w-5 h-5" /></a>
                      <a href="#" className="bg-pink-50 p-2 rounded-full text-pink-400 hover:bg-pink-100 transition"><Instagram className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-teal-300 hover:bg-teal-400 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-md shadow-teal-100">
                <Mail className="w-5 h-5 inline mr-2" />Contact The Team
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-slate-700">Our Services</h1>
            <p className="text-center text-slate-500 text-lg mb-12">Crafting moments of joy</p>
            <div className="mb-16">
              <div className="relative bg-white rounded-3xl shadow-xl shadow-violet-100 overflow-hidden p-3">
                <div className="relative h-96 rounded-2xl overflow-hidden">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-900/50 to-transparent flex items-end">
                    <div className="p-8 text-white">
                      <h3 className="text-3xl font-bold mb-2">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-4">
                         <p className="text-lg flex items-center"><Calendar className="w-5 h-5 mr-2 text-pink-200" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                         <p className="text-lg flex items-center"><Users className="w-5 h-5 mr-2 text-sky-200" />{pastEvents[carouselIndex].attendees} guests</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full transition shadow-lg text-slate-600">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full transition shadow-lg text-slate-600">
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {pastEvents.map((_, i) => (<button key={i} onClick={() => setCarouselIndex(i)} className={`w-3 h-3 rounded-full transition ${i === carouselIndex ? 'bg-white' : 'bg-white/50'}`} />))}
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Smooth, professional gatherings', color: 'bg-sky-100 text-sky-500' }, { title: 'Weddings', icon: '💒', desc: 'Dreamy, romantic unions', color: 'bg-pink-100 text-pink-500' }, { title: 'Private', icon: '🎉', desc: 'Joyful celebrations', color: 'bg-teal-100 text-teal-500' }].map((s, i) => (
                <div key={i} className="bg-white rounded-3xl shadow-lg shadow-slate-100 p-8 text-center transform hover:scale-105 transition border border-slate-50 group">
                  <div className={`text-4xl mb-6 w-20 h-20 mx-auto flex items-center justify-center rounded-full ${s.color} group-hover:scale-110 transition-transform`}>{s.icon}</div>
                  <h3 className="text-2xl font-bold text-slate-700 mb-3">{s.title}</h3>
                  <p className="text-slate-500">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-pink-300 hover:bg-pink-400 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-md shadow-pink-100">
                <Mail className="w-5 h-5 inline mr-2" />Book Your Event
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-slate-700">Event Diary</h1>
            <p className="text-center text-slate-500 text-lg mb-12">Musings and memories</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-violet-400 hover:text-violet-600 font-medium flex items-center mb-6">
                  <ChevronLeft className="w-5 h-5 mr-1" />Back to Diary
                </button>
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 overflow-hidden border border-slate-50">
                  <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-96 object-cover" />
          <div className="p-8">
            <p className="text-pink-400 font-semibold mb-2">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-bold text-slate-700 mb-6">{selectedBlogPost.title}</h2>
                    <p className="text-slate-600 text-lg leading-relaxed">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white rounded-3xl shadow-md shadow-slate-100 overflow-hidden transform hover:scale-105 transition cursor-pointer border border-slate-50 group" onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-48 overflow-hidden relative">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      </div>
                      <div className="p-6">
                        <p className="text-sky-400 text-sm font-semibold mb-2">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-bold text-slate-700 mb-3 group-hover:text-pink-400 transition-colors">{p.title}</h3>
                        <p className="text-slate-500 mb-4 text-sm">{p.excerpt}</p>
                        <span className="text-violet-400 font-medium hover:text-violet-600">Read More →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-white text-slate-500 py-12 border-t border-violet-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <img src={infusionLogo} alt="INFUSION" className="h-48 mx-auto mb-6 opacity-60 hover:opacity-100 transition-opacity" />
          <p className="text-lg mb-2">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-sm text-slate-400">Created with love and soft colors.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;