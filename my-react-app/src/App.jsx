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
    <div className="bg-amber-50 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl border border-stone-200">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-stone-200 rounded-lg transition-all duration-200 transform hover:scale-110 text-stone-700">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h3 className="text-xl font-bold text-green-900 tracking-wide">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-stone-200 rounded-lg transition-all duration-200 transform hover:scale-110 text-stone-700">
          <ChevronRight className="w-6 h-6" />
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
              className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 transform 
              ${isDateSelected(date) ? 'bg-green-800 text-stone-100 scale-105 shadow-lg' : ''} 
              ${locked ? 'bg-stone-200 text-stone-400 cursor-not-allowed opacity-60' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-stone-200 scale-110 shadow-md text-green-900' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-stone-700 border border-stone-100 hover:border-green-800 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-1 w-1 h-1 bg-stone-500 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-4 flex gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-stone-300 rounded"></div><span>Unavailable</span></div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-800 rounded"></div><span>Selected</span></div>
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
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      {/* Navbar - Forest Green */}
      <nav className="bg-green-900 shadow-md sticky top-0 z-50 border-b-4 border-amber-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-90 transition-opacity">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain" />
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-3 py-2 text-sm font-medium transition-all capitalize tracking-wide hover:text-amber-100 ${currentPage === p ? 'text-amber-100 border-b-2 border-amber-100' : 'text-stone-300'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-stone-100 p-2 hover:bg-green-800 rounded-lg">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-green-800 px-4 py-4 space-y-2 border-t border-green-700">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-stone-100 hover:bg-green-700 rounded capitalize">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen bg-stone-50">
          {/* Hero Section - Forest Green Background */}
          <div className="bg-green-900 text-stone-100 py-20 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Welcome to <span className="text-amber-200 italic">INFUSION</span> Events</h1>
              <p className="text-xl md:text-2xl mb-10 text-stone-300 max-w-3xl mx-auto font-light">Where nature meets elegance. We curate organic, unforgettable experiences.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-amber-900 hover:bg-amber-800 text-stone-100 font-bold py-4 px-10 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg border border-amber-800">Start Planning</button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold text-stone-800 mb-6 font-serif">Our Philosophy</h2>
              <div className="w-20 h-1 bg-green-900 mx-auto mb-8"></div>
              <p className="text-lg text-stone-600 max-w-4xl mx-auto leading-relaxed">INFUSION Events is grounded in the belief that every event should feel natural and effortless. We blend meticulous planning with organic design to create moments that last.</p>
            </div>
            
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-stone-800 mb-10 text-center font-serif">Featured Gatherings</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-all hover:shadow-xl cursor-pointer group border border-stone-200">
                    <div className="relative overflow-hidden h-56">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 sepia-[0.2]" />
                      <div className="absolute inset-0 bg-green-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <p className="text-stone-100 text-sm font-semibold">{new Date(e.date).toLocaleDateString('en-GB')}</p>
                      </div>
                    </div>
                    <div className="p-5 bg-amber-50">
                      <h3 className="font-bold text-lg text-green-900 mb-2 font-serif">{e.name}</h3>
                      <p className="text-sm text-stone-600"><Users className="w-4 h-4 inline mr-1 text-amber-800" />{e.attendees} guests</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-16 bg-white p-8 rounded-xl shadow-md border border-stone-200">
              <h2 className="text-4xl font-bold text-stone-800 mb-8 text-center font-serif">Availability</h2>
                <div className="max-w-2xl mx-auto"><EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} /></div>
            </div>
            
            <div className="bg-green-900 text-stone-100 rounded-xl shadow-lg p-10 text-center">
              <h2 className="text-3xl font-bold mb-6 font-serif">Let's Connect</h2>
              <div className="flex justify-center space-x-8 mb-8">
                <a href="#" className="text-stone-300 hover:text-amber-200 transform hover:scale-110 transition-all"><Facebook className="w-8 h-8" /></a>
                <a href="#" className="text-stone-300 hover:text-amber-200 transform hover:scale-110 transition-all"><Instagram className="w-8 h-8" /></a>
                <a href="#" className="text-stone-300 hover:text-amber-200 transform hover:scale-110 transition-all"><Linkedin className="w-8 h-8" /></a>
                <a href="#" className="text-stone-300 hover:text-amber-200 transform hover:scale-110 transition-all"><Twitter className="w-8 h-8" /></a>
              </div>
              <div>
                <button onClick={() => setCurrentPage('contact')} className="bg-stone-100 text-green-900 hover:bg-white font-bold py-3 px-8 rounded-lg transition-all shadow-lg">
                  <Mail className="w-5 h-5 inline mr-2" />Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-stone-100 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-8 text-green-900 font-serif">Reserve Your Date</h1>
            {formStep === 'calendar' ? (
              <div>
                <p className="text-center text-stone-600 mb-8 text-lg">Please select a date for your event.</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-amber-50 rounded-xl shadow-xl p-8 border border-stone-200">
                  <div className="mb-8 border-b border-stone-300 pb-6">
                  <button onClick={() => setFormStep('calendar')} className="text-green-800 hover:text-green-900 font-medium flex items-center transition-all hover:-translate-x-1">
                    <ChevronLeft className="w-5 h-5 mr-1" />Select Different Date
                  </button>
                  <p className="text-lg text-stone-600 mt-4">Chosen Date: <span className="font-bold text-green-900 text-xl">{formatSelectedDate(selectedDate)}</span></p>
                </div>
                <div className="space-y-6">
                  <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Name *</label><input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" placeholder="Your Name" /></div>
                    <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Email *</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" placeholder="email@domain.com" /></div>
                    <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Phone *</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" placeholder="+44 20 7946 0000" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Start *</label><input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" /></div>
                    <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">End *</label><input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Guest Count *</label><input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" placeholder="50" /></div>
                    <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Event Type *</label><select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all">
                      <option value="">Select type</option><option value="corporate">Corporate Event</option><option value="wedding">Wedding</option><option value="birthday">Birthday</option><option value="conference">Conference</option><option value="gala">Gala</option><option value="other">Other</option>
                    </select></div>
                  </div>
                  <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Venue Address *</label><input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" placeholder="123 Forest Lane" /></div>
                  <div><label className="block text-stone-700 font-bold mb-2 uppercase tracking-wider text-xs">Notes</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full px-4 py-3 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-800 focus:border-transparent transition-all" placeholder="Any specific natural themes?"></textarea></div>
                  <button onClick={handleFormSubmit} className="w-full bg-green-900 hover:bg-green-800 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center border border-green-700">
                    <Send className="w-5 h-5 mr-2" />Send Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-stone-100 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-green-900 font-serif">The Team</h1>
            <p className="text-center text-stone-600 text-lg mb-12 max-w-2xl mx-auto">Cultivating experiences from the ground up</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-all border border-stone-200">
            <div className="h-72 overflow-hidden">
                 <img src={m.image} alt={m.name} className={`w-full h-full object-cover ${m.imagePosition || 'object-center'} sepia-[0.1]`} />
            </div>
                  <div className="p-6 bg-amber-50">
                    <h3 className="text-2xl font-bold text-stone-800 mb-1 font-serif">{m.name}</h3>
                    <p className="text-amber-800 font-semibold mb-3 text-sm uppercase tracking-wider">{m.role}</p>
                    <p className="text-stone-600 mb-4 text-sm leading-relaxed">{m.bio}</p>
                    <div className="space-y-2 mb-4 pt-4 border-t border-stone-200">
                      <a href={`mailto:${m.email}`} className="flex items-center text-stone-600 hover:text-green-800 transition"><Mail className="w-4 h-4 mr-2" />{m.email}</a>
                      <a href={`tel:${m.phone.replace(/[^+\d]/g,'')}`} className="flex items-center text-stone-600 hover:text-green-800 transition"><Phone className="w-4 h-4 mr-2" />{m.phone}</a>
                    </div>
                    <div className="flex space-x-4">
                      <a href="#" className="text-stone-400 hover:text-green-800 transition"><Linkedin className="w-5 h-5" /></a>
                      <a href="#" className="text-stone-400 hover:text-green-800 transition"><Twitter className="w-5 h-5" /></a>
                      <a href="#" className="text-stone-400 hover:text-green-800 transition"><Instagram className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-amber-900 hover:bg-amber-800 text-stone-100 font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg">
                <Mail className="w-5 h-5 inline mr-2" />Reach Out
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-stone-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-green-900 font-serif">Services</h1>
            <p className="text-center text-stone-600 text-lg mb-12">Grounded in quality, elevated by design</p>
            <div className="mb-16">
              <div className="relative bg-green-900 rounded-xl shadow-xl overflow-hidden border-4 border-amber-50">
                <div className="relative h-96">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900 via-transparent to-transparent flex items-end">
                    <div className="p-8 text-stone-100">
                      <h3 className="text-3xl font-bold mb-2 font-serif">{pastEvents[carouselIndex].name}</h3>
                      <p className="text-lg text-amber-100"><Calendar className="w-5 h-5 inline mr-2" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                      <p className="text-lg text-amber-100"><Users className="w-5 h-5 inline mr-2" />{pastEvents[carouselIndex].attendees} guests</p>
                    </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full transition shadow-lg text-green-900">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full transition shadow-lg text-green-900">
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {pastEvents.map((_, i) => (<button key={i} onClick={() => setCarouselIndex(i)} className={`w-3 h-3 rounded-full transition ${i === carouselIndex ? 'bg-amber-400' : 'bg-stone-400'}`} />))}
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Grounded professionalism' }, { title: 'Weddings', icon: '💒', desc: 'Naturally beautiful unions' }, { title: 'Private', icon: '🎉', desc: 'Intimate gatherings' }].map((s, i) => (
                <div key={i} className="bg-amber-50 rounded-xl shadow-md p-8 text-center transform hover:scale-105 transition border border-stone-200 hover:border-green-800 group">
                  <div className="text-6xl mb-4 text-green-800 group-hover:scale-110 transition-transform">{s.icon}</div>
                  <h3 className="text-2xl font-bold text-green-900 mb-3 font-serif">{s.title}</h3>
                  <p className="text-stone-600">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-green-900 hover:bg-green-800 text-stone-100 font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg">
                <Mail className="w-5 h-5 inline mr-2" />Plan Your Event
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-stone-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-green-900 font-serif">Journal</h1>
            <p className="text-center text-stone-600 text-lg mb-12">Stories from the field</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-green-800 hover:text-green-900 font-medium flex items-center mb-6">
                  <ChevronLeft className="w-5 h-5 mr-1" />Back to Journal
                </button>
                <div className="bg-amber-50 rounded-xl shadow-xl overflow-hidden border border-stone-200">
                  <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-96 object-cover" />
          <div className="p-8">
            <p className="text-amber-800 font-semibold mb-2">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-bold text-green-900 mb-6 font-serif">{selectedBlogPost.title}</h2>
                    <p className="text-stone-700 text-lg leading-relaxed">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition cursor-pointer border border-stone-200 group" onClick={() => setSelectedBlogPost(p)}>
                      <img src={p.image} alt={p.title} className="w-full h-48 object-cover sepia-[0.2] group-hover:sepia-0 transition-all" />
                      <div className="p-6 bg-amber-50">
                        <p className="text-green-800 text-sm font-semibold mb-2">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-bold text-stone-800 mb-3 font-serif">{p.title}</h3>
                        <p className="text-stone-600 mb-4">{p.excerpt}</p>
                        <span className="text-amber-800 font-semibold hover:text-amber-900 border-b border-amber-800">Read Story →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-stone-900 text-stone-400 py-12 border-t-8 border-green-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <img src={infusionLogo} alt="INFUSION" className="h-48 mx-auto mb-6 opacity-80" />
          <p className="text-lg mb-2 text-stone-300">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-stone-500 text-sm">Rooted in Excellence.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;