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
    <div className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-2xl border border-zinc-100">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-black hover:text-white rounded-lg transition-all duration-200 transform hover:scale-110 text-black">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h3 className="text-xl font-bold text-black">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-black hover:text-white rounded-lg transition-all duration-200 transform hover:scale-110 text-black">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-sm font-semibold text-zinc-500 py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 transform 
              ${isDateSelected(date) ? 'bg-black text-white scale-105 shadow-lg' : ''} 
              ${locked ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed opacity-50' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-zinc-200 scale-110 shadow-md' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-zinc-50 text-black hover:bg-zinc-200 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-1 w-1 h-1 bg-red-500 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-4 flex gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-zinc-200 rounded"></div><span>Past/Booked</span></div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-black rounded"></div><span>Selected</span></div>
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
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navbar - Black Background */}
      <nav className="bg-black shadow-xl sticky top-0 z-50 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="hover:opacity-80 transition-opacity">
               <img src={infusionLogo} alt="INFUSION Events" className="h-64 object-contain" />
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-3 py-2 text-sm font-medium transition-all capitalize hover:tracking-wider ${currentPage === p ? 'text-white border-b-2 border-white' : 'text-zinc-400 hover:text-white'}`}>{p}</button>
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
          <div className="md:hidden bg-black border-t border-zinc-800 px-4 py-4 space-y-2">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-white hover:bg-zinc-900 rounded capitalize">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen bg-white">
          {/* Hero Section - Black Background */}
          <div className="bg-black text-white pb-24 relative overflow-hidden">
            {/* Subtle grid pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <img src={infusionLogo} alt="INFUSION" className="h-[512px] mx-auto" />
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">United With Music</h1>
              <p className="text-xl md:text-2xl mb-10 text-zinc-400 max-w-3xl mx-auto font-light">Where creativity meets excellence. We transform your vision into unforgettable experiences.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-white text-black hover:bg-zinc-200 font-bold py-4 px-10 rounded-none text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-white/20">
                Book Your Event Now
              </button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold text-black mb-6 uppercase tracking-widest">Who We Are</h2>
              <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
              <p className="text-lg text-zinc-600 max-w-4xl mx-auto leading-relaxed">INFUSION Events is a dynamic company creating extraordinary experiences. From corporate galas to intimate celebrations, we infuse every event with creativity and precision.</p>
            </div>
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-black mb-8 text-center uppercase tracking-widest">Featured Projects</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pastEvents.map(e => (
                  <div key={e.id} className="group bg-black rounded-lg shadow-lg overflow-hidden cursor-pointer relative">
                    <div className="relative overflow-hidden">
                      <img src={e.image} alt={e.name} className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                      <div className="absolute bottom-0 left-0 p-6 w-full">
                         <p className="text-zinc-400 text-xs font-semibold mb-1">{new Date(e.date).toLocaleDateString('en-GB')}</p>
                         <h3 className="font-bold text-xl text-white mb-1">{e.name}</h3>
                         <p className="text-xs text-zinc-400 flex items-center"><Users className="w-3 h-3 mr-1" />{e.attendees} attendees</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mb-16 bg-zinc-50 p-8 rounded-xl">
              <h2 className="text-4xl font-bold text-black mb-8 text-center uppercase tracking-widest">Event Calendar</h2>
              <div className="max-w-2xl mx-auto"><EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} /></div>
            </div>
            <div className="bg-black rounded-xl shadow-2xl p-12 text-white text-center relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-6 uppercase tracking-widest">Connect With Us</h2>
                <div className="flex justify-center space-x-8 mb-10">
                  <a href="#" className="text-white hover:text-zinc-400 transform hover:scale-110 transition-all"><Facebook className="w-8 h-8" /></a>
                  <a href="#" className="text-white hover:text-zinc-400 transform hover:scale-110 transition-all"><Instagram className="w-8 h-8" /></a>
                  <a href="#" className="text-white hover:text-zinc-400 transform hover:scale-110 transition-all"><Linkedin className="w-8 h-8" /></a>
                  <a href="#" className="text-white hover:text-zinc-400 transform hover:scale-110 transition-all"><Twitter className="w-8 h-8" /></a>
                </div>
                <div>
                  <button onClick={() => setCurrentPage('contact')} className="border-2 border-white bg-transparent hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-none transition-all">
                    <Mail className="w-5 h-5 inline mr-2" />Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-zinc-50 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-8 text-black uppercase tracking-widest">Book Your Event</h1>
            {formStep === 'calendar' ? (
              <div>
                <p className="text-center text-zinc-600 mb-8 text-lg">Select your preferred event date. Dates marked are already booked.</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-2xl p-8 border border-zinc-100">
                  <div className="mb-6 border-b border-zinc-100 pb-4">
                  <button onClick={() => setFormStep('calendar')} className="text-black hover:text-zinc-600 font-medium flex items-center transition-all hover:translate-x-[-5px]">
                    <ChevronLeft className="w-5 h-5 mr-1" />Change Date
                  </button>
                  <p className="text-lg text-zinc-800 mt-4">Selected Date: <span className="font-bold text-black text-xl block">{formatSelectedDate(selectedDate)}</span></p>
                </div>
                <div className="space-y-6">
                  <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Full Name *</label><input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" placeholder="John Doe" /></div>
                    <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Email *</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" placeholder="john@example.com" /></div>
                    <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Phone *</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" placeholder="+44 20 7946 0000" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Start Time *</label><input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" /></div>
                    <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">End Time *</label><input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Attendees *</label><input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" placeholder="50" /></div>
                    <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Event Type *</label><select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50">
                      <option value="">Select type</option><option value="corporate">Corporate Event</option><option value="wedding">Wedding</option><option value="birthday">Birthday</option><option value="conference">Conference</option><option value="gala">Gala</option><option value="other">Other</option>
                    </select></div>
                  </div>
                  <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Location *</label><input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" placeholder="123 Event Street" /></div>
                  <div><label className="block text-zinc-700 font-semibold mb-2 uppercase text-sm tracking-wider">Message</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full px-4 py-3 border border-zinc-300 rounded-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-zinc-50" placeholder="Tell us more..."></textarea></div>
                  <button onClick={handleFormSubmit} className="w-full bg-black hover:bg-zinc-800 text-white font-bold py-4 px-8 rounded-none transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center tracking-widest uppercase">
                    <Send className="w-5 h-5 mr-2" />Submit Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-zinc-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-black uppercase tracking-widest">Meet Our Team</h1>
            <p className="text-center text-zinc-600 text-lg mb-12 max-w-2xl mx-auto">The passionate professionals behind every event</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-all border border-zinc-100">
            <div className="relative transition-all duration-500">
                <img src={m.image} alt={m.name} className={`w-full h-72 object-cover ${m.imagePosition || 'object-center'}`} />
            </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-black mb-1">{m.name}</h3>
                    <p className="text-zinc-500 font-semibold mb-4 uppercase text-xs tracking-wider">{m.role}</p>
                    <p className="text-zinc-600 mb-6 text-sm leading-relaxed">{m.bio}</p>
                    <div className="space-y-2 mb-6 flex flex-col items-center">
                      <a href={`mailto:${m.email}`} className="flex items-center text-zinc-800 hover:text-black transition text-sm"><Mail className="w-4 h-4 mr-2" />{m.email}</a>
                      <a href={`tel:${m.phone.replace(/[^+\d]/g,'')}`} className="flex items-center text-zinc-800 hover:text-black transition text-sm"><Phone className="w-4 h-4 mr-2" />{m.phone}</a>
                    </div>
                    <div className="flex justify-center space-x-4">
                      <a href="#" className="text-zinc-400 hover:text-black transition"><Linkedin className="w-5 h-5" /></a>
                      <a href="#" className="text-zinc-400 hover:text-black transition"><Twitter className="w-5 h-5" /></a>
                      <a href="#" className="text-zinc-400 hover:text-black transition"><Instagram className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-zinc-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-black uppercase tracking-widest">Our Services</h1>
            <p className="text-center text-zinc-600 text-lg mb-12">Explore our portfolio of successful events</p>
            <div className="mb-16">
              <div className="relative bg-black rounded-xl shadow-2xl overflow-hidden">
                <div className="relative h-96">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex items-end">
                    <div className="p-10 text-white">
                      <h3 className="text-4xl font-bold mb-2">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-4 text-zinc-300">
                        <p className="text-lg flex items-center"><Calendar className="w-5 h-5 mr-2" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="text-lg flex items-center"><Users className="w-5 h-5 mr-2" />{pastEvents[carouselIndex].attendees} attendees</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black text-white p-3 rounded-full transition backdrop-blur-sm">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black text-white p-3 rounded-full transition backdrop-blur-sm">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[{ title: 'Corporate Events', icon: '🏢', desc: 'Professional conferences and galas' }, { title: 'Weddings', icon: '💒', desc: 'Magical celebrations' }, { title: 'Private Parties', icon: '🎉', desc: 'Special celebrations' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-10 text-center transform hover:scale-105 transition border border-zinc-100 group hover:bg-black hover:text-white">
                  <div className="text-6xl mb-6 grayscale group-hover:grayscale-0">{s.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 uppercase tracking-wide">{s.title}</h3>
                  <p className="text-zinc-500 group-hover:text-zinc-400">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-black text-white hover:bg-zinc-800 font-bold py-4 px-8 rounded-none transition-all transform hover:scale-105 shadow-xl">
                <Mail className="w-5 h-5 inline mr-2" />Book Your Event
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-zinc-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-black uppercase tracking-widest">Event Blog</h1>
            <p className="text-center text-zinc-600 text-lg mb-12">Latest news and insights</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-black hover:text-zinc-600 font-medium flex items-center mb-6">
                  <ChevronLeft className="w-5 h-5 mr-1" />Back to Blog
                </button>
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-zinc-100">
                  <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-96 object-cover transition-all duration-700" />
          <div className="p-10">
            <p className="text-zinc-500 font-bold mb-2 uppercase tracking-wider text-sm">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-bold text-black mb-6">{selectedBlogPost.title}</h2>
                    <p className="text-zinc-700 text-lg leading-relaxed">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition cursor-pointer border border-zinc-100 group" onClick={() => setSelectedBlogPost(p)}>
                      <div className="overflow-hidden h-48">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-all duration-500" />
                      </div>
                      <div className="p-6">
                        <p className="text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wider">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-bold text-black mb-3 group-hover:text-zinc-700 transition-colors">{p.title}</h3>
                        <p className="text-zinc-600 mb-4 text-sm">{p.excerpt}</p>
                        <span className="text-black font-bold border-b-2 border-black hover:text-zinc-600 hover:border-zinc-600 transition-all pb-1 text-sm">Read Article</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-black text-white py-12 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <img src={infusionLogo} alt="INFUSION" className="h-48 mx-auto mb-6 opacity-50 hover:opacity-100 transition-opacity" />
          <p className="text-lg mb-2 font-light">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-zinc-500 text-sm">Creating unforgettable moments, one event at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;