import React, { useState } from 'react';
import { Calendar, Mail, Phone, Users, ChevronLeft, ChevronRight, Facebook, Instagram, Linkedin, Twitter, Menu, X, Send, Sun, Zap, Sparkles } from 'lucide-react';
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
    <div className="bg-white rounded-lg shadow-xl p-6 border-4 border-sky-100 transition-all duration-300 hover:shadow-[0_15px_40px_rgba(23,37,84,0.3)]">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-sky-50 rounded-full transition-all duration-200 text-blue-800">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h3 className="text-xl font-bold text-blue-950 uppercase tracking-wider">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-sky-50 rounded-full transition-all duration-200 text-blue-800">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-4 border-b border-sky-300 pb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-xs font-bold text-blue-700 py-2 uppercase tracking-widest">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded-md text-sm font-medium transition-all duration-300 transform 
              ${isDateSelected(date) ? 'bg-blue-800 text-white shadow-md border-2 border-sky-400' : ''} 
              ${locked ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-sky-100 text-blue-950 scale-105' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-blue-950 hover:bg-sky-50 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute bottom-1 w-1 h-1 bg-blue-500 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-6 flex gap-6 text-xs text-blue-700 justify-center uppercase tracking-widest">
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-gray-400 rounded-full"></div><span>Unavailable</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-800 rounded-full"></div><span>Selected</span></div>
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
    alert('Thank you! Your event booking request has been submitted.');
    setFormData({ fullName: '', email: '', phone: '', startTime: '', endTime: '', attendees: '', location: '', eventType: '', message: '' });
    setSelectedDate(null);
    setFormStep('calendar');
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-blue-950 selection:bg-sky-400 selection:text-blue-950">
      {/* Navbar - Navy */}
      <nav className="bg-blue-950 shadow-lg sticky top-0 z-50 border-b-4 border-sky-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-80 transition-opacity">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain brightness-0 invert filter" />
            </button>
            <div className="hidden md:flex space-x-6">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-2 py-2 text-sm font-bold uppercase tracking-widest transition-all ${currentPage === p ? 'text-sky-400 border-b-2 border-sky-400' : 'text-sky-100 hover:text-sky-300'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-sky-100 p-2 hover:bg-blue-800 rounded transition-colors">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-blue-950 px-4 py-4 space-y-2 border-t border-blue-800">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-sky-100 hover:text-sky-400 hover:bg-blue-800 uppercase tracking-widest text-sm font-bold rounded">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen">
          {/* Hero Section - Royal Blue to Navy Gradient with Sky Blue accents */}
          <div className="bg-gradient-to-br from-blue-800 to-blue-950 text-white py-32 relative overflow-hidden">
             {/* Abstract Sky Blue Element */}
             <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
             
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight leading-tight">
                <span className="text-sky-400">Precision.</span> <br className="sm:hidden"/> Elevated.
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-sky-100 max-w-3xl mx-auto font-light tracking-wide">Delivering flawless events with unparalleled strategy and execution.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-sky-400 hover:bg-sky-500 text-blue-950 font-bold py-4 px-10 rounded-lg text-lg uppercase tracking-widest transition-all transform hover:-translate-y-1 shadow-2xl shadow-sky-400/30">
                Start Your Project
              </button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="mb-20 text-center">
              <h2 className="text-4xl font-bold text-blue-950 mb-4">The Blue Standard</h2>
              <div className="w-16 h-1 bg-blue-700 mx-auto mb-10"></div>
              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed font-light">INFUSION Events provides bespoke planning services, ensuring every corporate meeting, gala, or private event is a masterful execution of your vision.</p>
            </div>
            
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-blue-700 mb-12 text-center uppercase tracking-wider">Recent Successes</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 group cursor-pointer border-t-4 border-blue-200 hover:border-sky-400">
                    <div className="relative overflow-hidden h-72">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-blue-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white border border-white px-6 py-2 uppercase tracking-widest text-xs hover:bg-white hover:text-blue-950 transition-colors">View Case Study</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-xl text-blue-950 mb-1">{e.name}</h3>
                      <p className="text-sm text-sky-500 uppercase tracking-widest font-semibold">{e.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-20 grid lg:grid-cols-2 gap-12 items-center bg-blue-50 p-12 rounded-xl shadow-inner border-l-8 border-blue-700">
               <div className="order-2 lg:order-1">
                  <h2 className="text-4xl font-bold mb-4 text-blue-950">Book a Consultation</h2>
                  <p className="text-gray-700 leading-relaxed mb-6">Verify availability for your preferred date and start the planning process with our team of experts.</p>
                  <ul className="space-y-3 text-sm tracking-wide">
                    <li className="flex items-center text-blue-800"><Zap className="w-4 h-4 mr-3 text-sky-500" />Strategic Planning</li>
                    <li className="flex items-center text-blue-800"><Sparkles className="w-4 h-4 mr-3 text-sky-500" />Design & Creative</li>
                    <li className="flex items-center text-blue-800"><Sun className="w-4 h-4 mr-3 text-sky-500" />Flawless Execution</li>
                  </ul>
               </div>
               <div className="order-1 lg:order-2">
                 <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} />
               </div>
            </div>
            
            <div className="text-center">
              <h2 className="text-3xl font-bold text-blue-950 mb-8">Connect With Our Team</h2>
              <div className="flex justify-center space-x-10 mb-12">
                <a href="#" className="text-blue-700 hover:text-sky-500 transition-colors"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="text-blue-700 hover:text-sky-500 transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-blue-700 hover:text-sky-500 transition-colors"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="text-blue-700 hover:text-sky-500 transition-colors"><Twitter className="w-6 h-6" /></a>
              </div>
              <button onClick={() => setCurrentPage('contact')} className="text-blue-950 border-b-2 border-blue-950 pb-1 hover:text-sky-500 hover:border-sky-500 transition-all uppercase tracking-widest text-sm font-bold">
                Inquire Today
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-sky-50 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-4 text-blue-950">Contact Us</h1>
            <p className="text-center text-blue-700 mb-12 font-medium uppercase tracking-widest text-sm">Let's discuss your next event</p>
            
            {formStep === 'calendar' ? (
              <div className="bg-white p-10 shadow-xl border-t-8 border-blue-700 rounded-lg">
                <p className="text-center text-blue-950 mb-8 font-bold text-xl">Select a preferred consultation date</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-white shadow-2xl p-10 rounded-lg border-2 border-sky-300">
                  <div className="mb-8 border-b border-blue-100 pb-6 flex justify-between items-end">
                   <div>
                      <p className="text-xs text-blue-700 uppercase tracking-widest font-bold mb-1">Date Selected</p>
                      <p className="text-2xl font-bold text-blue-950">{formatSelectedDate(selectedDate)}</p>
                   </div>
                   <button onClick={() => setFormStep('calendar')} className="text-blue-500 hover:text-blue-700 text-sm transition-colors flex items-center">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Change Date
                  </button>
                </div>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Full Name</label>
                        <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" placeholder="John Doe" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Email Address</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Telephone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" placeholder="+44 20 0000 0000" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Guest Count</label>
                        <input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" placeholder="200" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Start Time</label>
                        <input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">End Time</label>
                        <input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" />
                    </div>
                  </div>
                   <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Event Type</label>
                        <select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950">
                           <option value="">Select an event type...</option><option value="corporate">Corporate Gala</option><option value="wedding">Wedding</option><option value="birthday">Private Party</option><option value="conference">Conference</option><option value="gala">Charity Gala</option><option value="other">Other</option>
                        </select>
                    </div>
                   <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Venue Location</label>
                        <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" placeholder="City / Venue Name" />
                    </div>
                   <div className="group">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-blue-700 transition-colors">Additional Details</label>
                        <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full py-3 border-b border-gray-200 focus:border-sky-400 outline-none bg-transparent transition-all text-blue-950" placeholder="Briefly describe your requirements..."></textarea>
                    </div>
                  <button onClick={handleFormSubmit} className="w-full bg-blue-950 hover:bg-blue-800 text-white font-bold py-4 px-8 text-sm uppercase tracking-widest transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center mt-6 rounded-lg">
                    Submit Request <Send className="w-4 h-4 ml-3 text-sky-400" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-6 text-blue-950">Our Team</h1>
            <p className="text-center text-blue-700 text-sm uppercase tracking-widest mb-16">The core of our operational excellence</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white shadow-xl group hover:shadow-2xl transition-all duration-300 border-t-4 border-sky-400">
            <div className="relative h-72 overflow-hidden">
                <img src={m.image} alt={m.name} className={`w-full h-full object-cover ${m.imagePosition || 'object-center'} grayscale-[50%] group-hover:grayscale-0 transition-all duration-700`} />
            </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-blue-950 mb-1">{m.name}</h3>
                    <p className="text-blue-700 font-semibold mb-4 text-xs uppercase tracking-widest">{m.role}</p>
                    <p className="text-gray-600 mb-6 text-sm font-light leading-relaxed">{m.bio}</p>
                    <div className="flex justify-center space-x-4">
                       <a href={`mailto:${m.email}`} className="text-blue-600 hover:text-sky-500 transition"><Mail className="w-5 h-5" /></a>
                       <a href="#" className="text-blue-600 hover:text-sky-500 transition"><Linkedin className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-white border-2 border-blue-950 text-blue-950 hover:bg-blue-950 hover:text-white font-bold py-3 px-8 text-sm uppercase tracking-widest transition-all rounded-lg">
                Schedule a Meeting
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-sky-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-6 text-blue-950">Our Services</h1>
            <p className="text-center text-blue-700 text-sm uppercase tracking-widest mb-16">Specialized event solutions</p>
            <div className="mb-20">
              <div className="relative bg-white shadow-2xl rounded-xl border-4 border-white">
                <div className="relative h-[500px] rounded-lg overflow-hidden">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover grayscale-[30%]" />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-blue-950/80 to-transparent p-12 text-white">
                      <h3 className="text-4xl font-bold mb-2">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-8 text-sky-400 text-sm uppercase tracking-widest font-semibold">
                        <p className="flex items-center"><Calendar className="w-4 h-4 mr-2" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="flex items-center"><Users className="w-4 h-4 mr-2" />{pastEvents[carouselIndex].attendees} Attendees</p>
                      </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-blue-950/60 hover:bg-blue-700 text-white p-3 rounded-full transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-blue-950/60 hover:bg-blue-700 text-white p-3 rounded-full transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Conferences, product launches, and employee recognition events.' }, { title: 'Social & Private', icon: '🥂', desc: 'Anniversaries, milestone birthdays, and exclusive gatherings.' }, { title: 'Weddings', icon: '💍', desc: 'Bespoke design and execution for unforgettable ceremonies.' }].map((s, i) => (
                <div key={i} className="bg-white p-10 text-center shadow-lg hover:-translate-y-1 transition-transform duration-300 border-b-4 border-blue-200 hover:border-blue-700 rounded-lg">
                  <div className="text-5xl mb-6 text-blue-700">{s.icon}</div>
                  <h3 className="text-2xl font-bold text-blue-950 mb-4">{s.title}</h3>
                  <p className="text-gray-600 font-light leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-blue-700 text-white hover:bg-blue-800 font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg rounded-lg">
                View Planning Packages
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-center mb-6 text-blue-950">Insights</h1>
            <p className="text-center text-blue-700 text-sm uppercase tracking-widest mb-16">The latest in event design and strategy</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-blue-700 hover:text-blue-950 font-bold uppercase text-xs tracking-widest flex items-center mb-8 transition-colors">
                  <ChevronLeft className="w-4 h-4 mr-1" /> Back to Insights
                </button>
                <div className="bg-white shadow-2xl rounded-xl overflow-hidden border border-sky-200">
                  <div className="h-96 relative">
                      <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover" />
                  </div>
          <div className="p-10">
            <p className="text-sky-500 font-bold mb-4 text-xs uppercase tracking-widest">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-bold text-blue-950 mb-6">{selectedBlogPost.title}</h2>
                    <div className="w-16 h-1 bg-blue-700 mb-6"></div>
                    <p className="text-gray-700 text-lg leading-loose font-light">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white shadow-lg hover:shadow-xl transition-all cursor-pointer group rounded-lg border border-gray-100 hover:border-sky-400" onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-64 overflow-hidden relative rounded-t-lg">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      <div className="p-6">
                        <p className="text-blue-700 text-xs font-bold mb-3 uppercase tracking-widest">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-bold text-blue-950 mb-4 group-hover:text-blue-700 transition-colors">{p.title}</h3>
                        <p className="text-gray-500 mb-6 text-sm line-clamp-2 font-light">{p.excerpt}</p>
                        <span className="text-blue-950 border-b border-sky-400 pb-1 text-xs uppercase tracking-widest font-bold hover:text-sky-500">Read Article</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-blue-950 text-sky-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <div className="mb-4 flex justify-center">
               <img src={infusionLogo} alt="INFUSION" className="h-48 brightness-0 invert opacity-80" />
           </div>
          <p className="text-sm font-light mb-1">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-xs uppercase tracking-widest text-sky-400 font-semibold">Global Event Management</p>
        </div>
      </footer>
    </div>
  );
};

export default App;