import React, { useState } from 'react';
import { Calendar, Mail, Phone, Users, ChevronLeft, ChevronRight, Facebook, Instagram, Linkedin, Twitter, Menu, X, Send, Zap, Clock, MapPin } from 'lucide-react';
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
    <div className="bg-gray-900 rounded-xl border border-gray-800 shadow-xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-black/50">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-gray-800 rounded-full transition-all duration-200 text-gray-400 hover:text-cyan-400">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-semibold text-gray-100 uppercase tracking-wider">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-gray-800 rounded-full transition-all duration-200 text-gray-400 hover:text-cyan-400">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-4 border-b border-gray-800 pb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-xs font-medium text-cyan-400 py-1 uppercase">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded text-sm font-normal transition-all duration-200 
              ${isDateSelected(date) ? 'bg-cyan-400 text-gray-900 font-semibold shadow-md shadow-cyan-400/30' : ''} 
              ${locked ? 'bg-gray-800 text-gray-600 cursor-not-allowed' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-gray-800 text-cyan-400 border border-cyan-400' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-gray-900 text-gray-100 hover:bg-gray-800 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-gray-600 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-6 flex gap-6 text-xs text-gray-400 justify-center uppercase tracking-wider">
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-gray-600 rounded-full"></div><span>Booked</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-cyan-400 rounded-full"></div><span>Selected</span></div>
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
    alert('Thank you! Your event inquiry has been successfully submitted.');
    setFormData({ fullName: '', email: '', phone: '', startTime: '', endTime: '', attendees: '', location: '', eventType: '', message: '' });
    setSelectedDate(null);
    setFormStep('calendar');
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-black font-sans text-gray-100 selection:bg-cyan-600 selection:text-white">
      {/* Navbar - Deep Charcoal/Black */}
      <nav className="bg-black border-b border-gray-900 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-80 transition-opacity">
              {/* Filter used to make logo cyan/white on dark background */}
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain" style={{filter: 'invert(88%) sepia(21%) saturate(1450%) hue-rotate(143deg) brightness(1001%) contrast(92%)'}}/>
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-1 py-1 text-sm font-medium uppercase tracking-widest transition-all ${currentPage === p ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-cyan-400 hover:border-b-2 hover:border-gray-800'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-400 p-2 hover:bg-gray-900 rounded transition-colors">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-black px-4 py-3 space-y-1 border-t border-gray-900">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-gray-400 hover:text-cyan-400 hover:bg-gray-900 uppercase tracking-wider text-sm font-medium rounded">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen">
          {/* Hero Section - Dark Gradient with Electric Blue Accent */}
          <div className="bg-gradient-to-b from-black to-gray-950 py-32 border-b border-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-6xl md:text-8xl font-extrabold mb-4 tracking-tight leading-tight">
                <span className="text-gray-100">INFUSION.</span> <br/> 
                <span className="text-cyan-400">Elevated.</span>
              </h1>
              <p className="text-xl md:text-2xl mb-12 text-gray-400 max-w-4xl mx-auto font-light">The next level in strategic event planning and flawless global execution.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-cyan-400 hover:bg-cyan-500 text-black font-bold py-4 px-10 rounded-lg text-lg uppercase tracking-widest transition-all shadow-xl shadow-cyan-400/30">
                Initiate Project
              </button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="mb-20 text-center">
              <h2 className="text-4xl font-light text-gray-100 mb-4">Our Core Mission</h2>
              <div className="w-16 h-1 bg-cyan-400 mx-auto mb-10"></div>
              <p className="text-lg text-gray-400 max-w-4xl mx-auto leading-relaxed font-light">We leverage cutting-edge technology and deep industry expertise to craft unforgettable corporate and private events.</p>
            </div>
            
            <div className="mb-20">
              <h2 className="text-3xl font-medium text-cyan-400 mb-12 text-center uppercase tracking-wider">Case Studies</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-gray-900 border border-gray-800 shadow-xl hover:shadow-cyan-400/10 transition-shadow duration-300 group cursor-pointer">
                    <div className="relative overflow-hidden h-64">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover grayscale opacity-70 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-cyan-400 border border-cyan-400 px-6 py-2 uppercase tracking-widest text-xs hover:bg-cyan-400 hover:text-gray-950 transition-colors">View Report</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-lg text-gray-100 mb-1">{e.name}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">{new Date(e.date).toLocaleDateString('en-GB')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-20 grid lg:grid-cols-2 gap-12 items-start bg-gray-900 p-12 rounded-xl border border-cyan-400/20 shadow-2xl shadow-black/50">
               <div className="order-2 lg:order-1">
                  <h2 className="text-3xl font-semibold mb-4 text-gray-100">Schedule a Consultation</h2>
                  <p className="text-gray-400 leading-relaxed mb-8">Check our availability and reserve a time slot to begin designing your bespoke event.</p>
                  <div className="space-y-4 text-sm tracking-wide">
                    <div className="flex items-center text-gray-300"><Zap className="w-4 h-4 mr-3 text-cyan-400" />Real-Time Availability</div>
                    <div className="flex items-center text-gray-300"><Clock className="w-4 h-4 mr-3 text-cyan-400" />Dedicated Time Slot</div>
                    <div className="flex items-center text-gray-300"><MapPin className="w-4 h-4 mr-3 text-cyan-400" />Virtual or In-Person</div>
                  </div>
               </div>
               <div className="order-1 lg:order-2">
                 <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} />
               </div>
            </div>
            
            <div className="text-center">
              <h2 className="text-3xl font-medium text-gray-100 mb-8">Connect With Us</h2>
              <div className="flex justify-center space-x-10 mb-12">
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Twitter className="w-6 h-6" /></a>
              </div>
              <button onClick={() => setCurrentPage('contact')} className="text-cyan-400 border-b border-cyan-400 pb-1 hover:text-gray-100 hover:border-gray-100 transition-all uppercase tracking-widest text-sm font-medium">
                Start Your Conversation
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-gray-950 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-light text-center mb-4 text-gray-100">Begin Your Project</h1>
            <p className="text-center text-cyan-400 mb-12 font-medium uppercase tracking-widest text-sm">Schedule a design consultation</p>
            
            {formStep === 'calendar' ? (
              <div className="bg-gray-900 p-10 shadow-2xl border-t-4 border-cyan-400 rounded-xl">
                <p className="text-center text-gray-100 mb-8 font-semibold text-xl">Select a preferred consultation date</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-gray-900 shadow-2xl p-10 rounded-xl border border-gray-800">
                  <div className="mb-8 border-b border-gray-800 pb-6 flex justify-between items-end">
                   <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest font-medium mb-1">Selected Date</p>
                      <p className="text-2xl font-semibold text-gray-100">{formatSelectedDate(selectedDate)}</p>
                   </div>
                   <button onClick={() => setFormStep('calendar')} className="text-cyan-400 hover:text-cyan-500 text-sm transition-colors flex items-center">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Change Date
                  </button>
                </div>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Full Name</label>
                        <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" placeholder="Jane Smith" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Email Address</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" placeholder="jane@infusion.com" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Telephone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" placeholder="+44 20 1234 5678" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Guest Count</label>
                        <input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" placeholder="150" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Start Time</label>
                        <input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">End Time</label>
                        <input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" />
                    </div>
                  </div>
                   <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Event Type</label>
                        <select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100">
                           <option className="bg-gray-900" value="">Select an event type...</option><option className="bg-gray-900" value="corporate">Corporate Event</option><option className="bg-gray-900" value="wedding">Wedding</option><option className="bg-gray-900" value="birthday">Private Celebration</option><option className="bg-gray-900" value="conference">Conference/Summit</option><option className="bg-gray-900" value="gala">Gala/Fundraiser</option><option className="bg-gray-900" value="other">Other</option>
                        </select>
                    </div>
                   <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Venue Location</label>
                        <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" placeholder="London, UK" />
                    </div>
                   <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-cyan-400 transition-colors">Project Brief / Details</label>
                        <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full py-3 border-b border-gray-700 focus:border-cyan-400 outline-none bg-transparent transition-all text-gray-100" placeholder="Any specific requirements, themes, or budget considerations?"></textarea>
                    </div>
                  <button onClick={handleFormSubmit} className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-semibold py-4 px-8 text-sm uppercase tracking-widest transition-all shadow-xl shadow-cyan-400/30 flex items-center justify-center mt-6 rounded-lg">
                    Submit Inquiry <Send className="w-4 h-4 ml-3" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentPage === 'team' && (
        <div className="min-h-screen bg-black py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-light text-center mb-6 text-gray-100">Our Executive Team</h1>
            <p className="text-center text-gray-400 text-sm uppercase tracking-widest mb-16">The dedicated strategists behind every success</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-gray-900 border border-gray-800 shadow-xl group hover:shadow-cyan-400/20 transition-all duration-300">
            <div className="relative h-72 overflow-hidden">
                <img src={m.image} alt={m.name} className={`w-full h-full object-cover ${m.imagePosition || 'object-center'} grayscale-[50%] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700`} />
            </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-semibold text-gray-100 mb-1">{m.name}</h3>
                    <p className="text-cyan-400 font-medium mb-4 text-xs uppercase tracking-widest">{m.role}</p>
                    <p className="text-gray-400 mb-6 text-sm font-light leading-relaxed">{m.bio}</p>
                    <div className="flex justify-center space-x-4">
                       <a href={`mailto:${m.email}`} className="text-gray-500 hover:text-cyan-400 transition"><Mail className="w-5 h-5" /></a>
                       <a href="#" className="text-gray-500 hover:text-cyan-400 transition"><Linkedin className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="text-cyan-400 border border-cyan-400 hover:bg-cyan-400 hover:text-black font-medium py-3 px-8 text-sm uppercase tracking-widest transition-all rounded-lg">
                Join Our Network
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-gray-950 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-light text-center mb-6 text-gray-100">Bespoke Services</h1>
            <p className="text-center text-gray-400 text-sm uppercase tracking-widest mb-16">End-to-end event production and management</p>
            <div className="mb-20">
              <div className="relative bg-gray-900 shadow-xl rounded-xl border border-gray-800">
                <div className="relative h-[500px] rounded-t-xl overflow-hidden">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover grayscale-[10%] opacity-90" />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-12 text-gray-100">
                      <h3 className="text-4xl font-semibold mb-2">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-8 text-cyan-400 text-sm uppercase tracking-widest font-medium">
                        <p className="flex items-center"><Calendar className="w-4 h-4 mr-2" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="flex items-center"><Users className="w-4 h-4 mr-2" />{pastEvents[carouselIndex].attendees} Guests</p>
                      </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-cyan-400 p-3 rounded-full transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-cyan-400 p-3 rounded-full transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Conferences, product launches, and employee recognition events.' }, { title: 'Social & Private', icon: '🥂', desc: 'Anniversaries, milestone birthdays, and exclusive gatherings.' }, { title: 'Weddings', icon: '💍', desc: 'Bespoke design and execution for unforgettable ceremonies.' }].map((s, i) => (
                <div key={i} className="bg-gray-900 p-10 text-center shadow-xl hover:shadow-cyan-400/10 transition-shadow duration-300 border-t-2 border-cyan-400 rounded-xl">
                  <div className="text-4xl mb-6 text-cyan-400">{s.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-100 mb-3">{s.title}</h3>
                  <p className="text-gray-400 font-light leading-relaxed text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-cyan-400 text-black hover:bg-cyan-500 font-medium py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg shadow-cyan-400/30 rounded-lg">
                View Service Packages
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-black py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-light text-center mb-6 text-gray-100">Insights</h1>
            <p className="text-center text-gray-400 text-sm uppercase tracking-widest mb-16">The latest in event strategy and design trends</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-cyan-400 hover:text-gray-100 font-medium uppercase text-xs tracking-widest flex items-center mb-8 transition-colors">
                  <ChevronLeft className="w-4 h-4 mr-1" /> Back to Articles
                </button>
                <div className="bg-gray-900 shadow-2xl rounded-xl overflow-hidden border border-gray-800">
                  <div className="h-96 relative">
                      <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover opacity-80" />
                  </div>
          <div className="p-10">
            <p className="text-gray-500 font-medium mb-4 text-xs uppercase tracking-widest">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-semibold text-gray-100 mb-6">{selectedBlogPost.title}</h2>
                    <div className="w-10 h-0.5 bg-cyan-400 mb-6"></div>
                    <p className="text-gray-300 text-lg leading-loose font-light">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-gray-900 shadow-xl hover:shadow-cyan-400/10 transition-all cursor-pointer group rounded-xl border border-gray-800" onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-64 overflow-hidden relative rounded-t-xl">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" />
                      </div>
                      <div className="p-6">
                        <p className="text-gray-500 text-xs font-medium mb-3 uppercase tracking-widest">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-semibold text-gray-100 mb-4 group-hover:text-cyan-400 transition-colors">{p.title}</h3>
                        <p className="text-gray-400 mb-6 text-sm line-clamp-2 font-light">{p.excerpt}</p>
                        <span className="text-cyan-400 border-b border-gray-700 pb-1 text-xs uppercase tracking-widest font-medium hover:border-cyan-400">Read Article &rarr;</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-black text-gray-400 py-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <div className="mb-4 flex justify-center">
               <img src={infusionLogo} alt="INFUSION" className="h-48 brightness-0 invert opacity-70" style={{filter: 'invert(88%) sepia(21%) saturate(1450%) hue-rotate(143deg) brightness(10001%) contrast(92%)'}}/>
           </div>
          <p className="text-sm font-light mb-1">© 2025 INFUSION Events. All rights reserved.</p>
          <p className="text-xs uppercase tracking-widest text-cyan-400 font-medium">Event Strategy & Production</p>
        </div>
      </footer>
    </div>
  );
};

export default App;