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
    <div className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-2xl border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 transform hover:scale-110">
          <ChevronLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h3 className="text-xl font-bold text-slate-800">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 transform hover:scale-110">
          <ChevronRight className="w-6 h-6 text-slate-700" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-sm font-semibold text-slate-500 py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 transform 
              ${isDateSelected(date) ? 'bg-teal-600 text-white scale-105 shadow-lg' : ''} 
              ${locked ? 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-50' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-teal-50 scale-110 shadow-md' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-slate-700 border border-slate-100 hover:border-teal-200 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-1 w-1 h-1 bg-slate-500 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-4 flex gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-200 rounded"></div><span>Past/Booked</span></div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-teal-600 rounded"></div><span>Selected</span></div>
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
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navbar - Navy Background */}
      <nav className="bg-slate-900 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-90 transition-opacity">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain" />
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-3 py-2 text-sm font-medium transition-all capitalize hover:text-teal-400 ${currentPage === p ? 'text-teal-400 border-b-2 border-teal-400' : 'text-slate-300'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2 hover:bg-slate-800 rounded-lg">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 px-4 py-4 space-y-2 border-t border-slate-700">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-slate-300 hover:bg-slate-700 hover:text-white rounded capitalize">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen bg-slate-50">
          {/* Hero Section - Navy Background */}
          <div className="bg-slate-900 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">Welcome to <span className="text-teal-400">INFUSION</span> Events</h1>
              <p className="text-xl md:text-2xl mb-8 text-slate-300 max-w-3xl mx-auto font-light">Where creativity meets professional excellence. We transform your vision into unforgettable experiences.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 hover:shadow-xl shadow-lg">Book Your Event Now</button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold text-slate-800 mb-6">Who We Are</h2>
              <div className="w-20 h-1 bg-teal-600 mx-auto mb-8 rounded-full"></div>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto">INFUSION Events is a dynamic company creating extraordinary experiences. From corporate galas to intimate celebrations, we infuse every event with precision and style.</p>
            </div>
            
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-slate-800 mb-8 text-center">Featured Projects</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-all hover:shadow-xl cursor-pointer group border border-slate-200">
                    <div className="relative overflow-hidden">
                      <img src={e.image} alt={e.name} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <p className="text-white text-sm font-semibold">{new Date(e.date).toLocaleDateString('en-GB')}</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover:text-teal-700 transition-colors">{e.name}</h3>
                      <p className="text-sm text-slate-500"><Users className="w-4 h-4 inline mr-1" />{e.attendees} attendees</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-slate-800 mb-8 text-center">Event Calendar</h2>
                <div className="max-w-2xl mx-auto"><EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} /></div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border-t-4 border-teal-600">
              <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Connect With Us</h2>
              <div className="flex justify-center space-x-6 mb-8">
                <a href="#" className="text-slate-400 hover:text-teal-600 transform hover:scale-110 transition-all"><Facebook className="w-10 h-10" /></a>
                <a href="#" className="text-slate-400 hover:text-teal-600 transform hover:scale-110 transition-all"><Instagram className="w-10 h-10" /></a>
                <a href="#" className="text-slate-400 hover:text-teal-600 transform hover:scale-110 transition-all"><Linkedin className="w-10 h-10" /></a>
                <a href="#" className="text-slate-400 hover:text-teal-600 transform hover:scale-110 transition-all"><Twitter className="w-10 h-10" /></a>
              </div>
              <div className="text-center">
                <button onClick={() => setCurrentPage('contact')} className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 hover:shadow-lg">
                  <Mail className="w-5 h-5 inline mr-2" />Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-slate-50 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-8 text-slate-800">Book Your Event</h1>
            {formStep === 'calendar' ? (
              <div>
                <p className="text-center text-slate-600 mb-8 text-lg">Select your preferred event date. Dates marked are already booked.</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-xl p-8 border border-slate-200">
                  <div className="mb-6 border-b border-slate-100 pb-6">
                  <button onClick={() => setFormStep('calendar')} className="text-teal-600 hover:text-teal-800 font-medium flex items-center transition-all hover:-translate-x-1">
                    <ChevronLeft className="w-5 h-5 mr-1" />Change Date
                  </button>
                  <p className="text-lg text-slate-600 mt-4">Selected Date: <span className="font-bold text-teal-700">{formatSelectedDate(selectedDate)}</span></p>
                </div>
                <div className="space-y-6">
                  <div><label className="block text-slate-700 font-semibold mb-2">Full Name *</label><input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" placeholder="John Doe" /></div>
                    <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-slate-700 font-semibold mb-2">Email *</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" placeholder="john@example.com" /></div>
                    <div><label className="block text-slate-700 font-semibold mb-2">Phone *</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" placeholder="+44 20 7946 0000" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-slate-700 font-semibold mb-2">Start Time *</label><input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" /></div>
                    <div><label className="block text-slate-700 font-semibold mb-2">End Time *</label><input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-slate-700 font-semibold mb-2">Attendees *</label><input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" placeholder="50" /></div>
                    <div><label className="block text-slate-700 font-semibold mb-2">Event Type *</label><select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300">
                      <option value="">Select type</option><option value="corporate">Corporate Event</option><option value="wedding">Wedding</option><option value="birthday">Birthday</option><option value="conference">Conference</option><option value="gala">Gala</option><option value="other">Other</option>
                    </select></div>
                  </div>
                  <div><label className="block text-slate-700 font-semibold mb-2">Location *</label><input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" placeholder="123 Event Street" /></div>
                  <div><label className="block text-slate-700 font-semibold mb-2">Message</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all hover:border-teal-300" placeholder="Tell us more..."></textarea></div>
                  <button onClick={handleFormSubmit} className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-[1.02] hover:shadow-xl flex items-center justify-center">
                    <Send className="w-5 h-5 mr-2" />Submit Booking Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-slate-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-slate-800">Meet Our Team</h1>
            <p className="text-center text-slate-500 text-lg mb-12 max-w-2xl mx-auto">The passionate professionals behind every event</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all border border-slate-100">
            <img src={m.image} alt={m.name} className={`w-full h-64 object-cover ${m.imagePosition || 'object-center'}`} />
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-slate-800 mb-1">{m.name}</h3>
                    <p className="text-teal-600 font-semibold mb-3">{m.role}</p>
                    <p className="text-slate-600 mb-4">{m.bio}</p>
                    <div className="space-y-2 mb-4">
                      <a href={`mailto:${m.email}`} className="flex items-center text-slate-600 hover:text-teal-600 transition"><Mail className="w-4 h-4 mr-2" />{m.email}</a>
                      <a href={`tel:${m.phone.replace(/[^+\d]/g,'')}`} className="flex items-center text-slate-600 hover:text-teal-600 transition"><Phone className="w-4 h-4 mr-2" />{m.phone}</a>
                    </div>
                    <div className="flex space-x-4">
                      <a href="#" className="text-slate-400 hover:text-teal-600 transition"><Linkedin className="w-5 h-5" /></a>
                      <a href="#" className="text-slate-400 hover:text-teal-600 transition"><Twitter className="w-5 h-5" /></a>
                      <a href="#" className="text-slate-400 hover:text-teal-600 transition"><Instagram className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 hover:shadow-xl">
                <Mail className="w-5 h-5 inline mr-2" />Contact Our Team
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-slate-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-slate-800">Our Services</h1>
            <p className="text-center text-slate-500 text-lg mb-12">Explore our portfolio of successful events</p>
            <div className="mb-16">
              <div className="relative bg-white rounded-xl shadow-xl overflow-hidden">
                <div className="relative h-96">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-900/70 flex items-end">
                    <div className="p-8 text-white">
                      <h3 className="text-3xl font-bold mb-2">{pastEvents[carouselIndex].name}</h3>
                      <p className="text-lg text-slate-200"><Calendar className="w-5 h-5 inline mr-2 text-teal-400" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                      <p className="text-lg text-slate-200"><Users className="w-5 h-5 inline mr-2 text-teal-400" />{pastEvents[carouselIndex].attendees} attendees</p>
                    </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full transition shadow-lg text-slate-800">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full transition shadow-lg text-slate-800">
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {pastEvents.map((_, i) => (<button key={i} onClick={() => setCarouselIndex(i)} className={`w-3 h-3 rounded-full transition ${i === carouselIndex ? 'bg-teal-400' : 'bg-white/50'}`} />))}
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[{ title: 'Corporate Events', icon: '🏢', desc: 'Professional conferences and galas' }, { title: 'Weddings', icon: '💒', desc: 'Magical celebrations' }, { title: 'Private Parties', icon: '🎉', desc: 'Special celebrations' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-8 text-center transform hover:scale-105 transition border border-slate-100">
                  <div className="text-6xl mb-4 text-slate-700">{s.icon}</div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">{s.title}</h3>
                  <p className="text-slate-600">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 hover:shadow-xl">
                <Mail className="w-5 h-5 inline mr-2" />Book Your Event
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-slate-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-slate-800">Event Blog</h1>
            <p className="text-center text-slate-500 text-lg mb-12">Latest news and insights</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-teal-600 hover:text-teal-800 font-medium flex items-center mb-6">
                  <ChevronLeft className="w-5 h-5 mr-1" />Back to Blog
                </button>
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200">
                  <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-96 object-cover" />
          <div className="p-8">
            <p className="text-teal-600 font-semibold mb-2">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-bold text-slate-800 mb-6">{selectedBlogPost.title}</h2>
                    <p className="text-slate-700 text-lg leading-relaxed">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition cursor-pointer group border border-slate-100" onClick={() => setSelectedBlogPost(p)}>
                      <img src={p.image} alt={p.title} className="w-full h-48 object-cover" />
                      <div className="p-6">
                        <p className="text-teal-600 text-sm font-semibold mb-2">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-teal-700 transition-colors">{p.title}</h3>
                        <p className="text-slate-600 mb-4">{p.excerpt}</p>
                        <span className="text-teal-600 font-semibold hover:text-teal-800">Read More →</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <button onClick={() => setCurrentPage('contact')} className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 hover:shadow-xl">
                    <Mail className="w-5 h-5 inline mr-2" />Contact Us
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={infusionLogo} alt="INFUSION" className="h-10 mx-auto mb-4 opacity-80" />
          <p className="text-lg mb-2 text-slate-300">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-slate-500 text-sm">Creating unforgettable moments, one event at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;