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
    <div className="bg-white rounded-lg border border-gray-200 shadow-md p-6 transition-all duration-300 hover:shadow-lg">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-gray-100 rounded transition-all duration-200 text-gray-700">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-semibold text-gray-900 uppercase tracking-wider">{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-gray-100 rounded transition-all duration-200 text-gray-700">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-4 border-b border-gray-100 pb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-xs font-medium text-gray-500 py-1 uppercase">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const locked = showBookedDates && (isDatePast(date) || isDateBooked(date));
          return (
            <button key={date} onClick={() => handleDateClick(date)} onMouseEnter={() => setHoveredDate(date)} onMouseLeave={() => setHoveredDate(null)} disabled={locked}
              className={`aspect-square flex items-center justify-center rounded text-sm font-normal transition-all duration-200 
              ${isDateSelected(date) ? 'bg-blue-600 text-white font-semibold' : ''} 
              ${locked ? 'bg-gray-50 text-gray-300 cursor-not-allowed' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate === date ? 'bg-blue-50 text-gray-900 border border-blue-200' : ''} 
              ${!isDateSelected(date) && !locked && hoveredDate !== date ? 'bg-white text-gray-800 hover:bg-gray-50 cursor-pointer' : ''} 
              ${isDateBooked(date) && showBookedDates ? 'relative' : ''}`}>
              {date}
              {isDateBooked(date) && showBookedDates && <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-gray-500 rounded-full"></span>}
            </button>
          );
        })}
      </div>
      {showBookedDates && (
        <div className="mt-6 flex gap-6 text-xs text-gray-500 justify-center uppercase tracking-wider">
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-gray-500 rounded-full"></div><span>Booked</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-600 rounded-full"></div><span>Selected</span></div>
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
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-gray-900">
      {/* Navbar - White with Charcoal Grey Text and Blue Accent */}
      <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="flex items-center hover:opacity-80 transition-opacity">
              <img src={infusionLogo} alt="INFUSION" className="h-64 w-auto object-contain brightness-0 invert filter" style={{filter: 'invert(10%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(10%) contrast(100%)'}}/>
            </button>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'team', 'blog', 'contact'].map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} className={`px-1 py-1 text-sm font-medium uppercase tracking-widest transition-all ${currentPage === p ? 'text-black border-b-2 border-blue-600' : 'text-gray-600 hover:text-black hover:border-b-2 hover:border-gray-200'}`}>{p}</button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-700 p-2 hover:bg-gray-100 rounded transition-colors">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white px-4 py-3 space-y-1 border-t border-gray-100">
            {['home', 'services', 'team', 'blog', 'contact'].map(p => (
              <button key={p} onClick={() => { setCurrentPage(p); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-black hover:bg-gray-50 uppercase tracking-wider text-sm font-medium rounded">{p}</button>
            ))}
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div className="min-h-screen">
          {/* Hero Section - Minimalist White and Charcoal */}
          <div className="bg-white py-32 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-6xl md:text-7xl font-light mb-4 tracking-tighter">
                <span className="font-semibold text-black">Excellence</span> in Every <span className="text-blue-600 font-medium">Detail</span>
              </h1>
              <p className="text-xl md:text-2xl mb-12 text-gray-600 max-w-4xl mx-auto font-light">Bespoke event planning and management for corporate and private occasions.</p>
              <button onClick={() => setCurrentPage('contact')} className="bg-black hover:bg-gray-800 text-white font-medium py-3 px-10 rounded-full text-lg uppercase tracking-widest transition-all shadow-lg hover:shadow-xl border-2 border-transparent">
                Start Your Inquiry
              </button>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="mb-20 text-center">
              <h2 className="text-4xl font-light text-black mb-4">Our Approach</h2>
              <div className="w-12 h-0.5 bg-blue-600 mx-auto mb-10"></div>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">We combine strategic rigor with creative flair to produce seamless, impactful events.</p>
            </div>
            
            <div className="mb-20">
              <h2 className="text-3xl font-medium text-gray-800 mb-12 text-center uppercase tracking-wider">Featured Events</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {pastEvents.map(e => (
                  <div key={e.id} className="bg-white shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
                    <div className="relative overflow-hidden h-64">
                      <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-lg text-black mb-1">{e.name}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">{new Date(e.date).getFullYear()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-20 grid lg:grid-cols-2 gap-12 items-start bg-gray-50 p-12 rounded-lg border border-gray-100">
               <div className="order-2 lg:order-1">
                  <h2 className="text-3xl font-semibold mb-4 text-black">Check Availability</h2>
                  <p className="text-gray-600 leading-relaxed mb-8">Secure your date by checking our calendar and scheduling an introductory call.</p>
                  <div className="space-y-4">
                    <div className="flex items-center text-gray-700"><Zap className="w-4 h-4 mr-3 text-blue-600" />Full-Service Planning</div>
                    <div className="flex items-center text-gray-700"><Clock className="w-4 h-4 mr-3 text-blue-600" />Dedicated Project Manager</div>
                    <div className="flex items-center text-gray-700"><MapPin className="w-4 h-4 mr-3 text-blue-600" />Global Venue Network</div>
                  </div>
               </div>
               <div className="order-1 lg:order-2">
                 <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); setCurrentPage('contact'); }} selectedDate={selectedDate} showBookedDates={true} />
               </div>
            </div>
            
            <div className="text-center">
              <h2 className="text-3xl font-medium text-black mb-8">Follow Us</h2>
              <div className="flex justify-center space-x-10 mb-12">
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors"><Linkedin className="w-6 h-6" /></a>
              </div>
              <button onClick={() => setCurrentPage('contact')} className="text-blue-600 border-b border-blue-600 pb-1 hover:text-black hover:border-black transition-all uppercase tracking-widest text-sm font-medium">
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="min-h-screen bg-gray-50 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-light text-center mb-4 text-black">Inquire Now</h1>
            <p className="text-center text-gray-600 mb-12 font-light uppercase tracking-widest text-sm">Tell us about your event</p>
            
            {formStep === 'calendar' ? (
              <div className="bg-white p-10 shadow-lg border-t-4 border-blue-600 rounded-lg">
                <p className="text-center text-black mb-8 font-medium text-xl">Select a preferred consultation date</p>
                <EventCalendar onDateSelect={(d) => { setSelectedDate(d); setFormStep('form'); }} selectedDate={selectedDate} showBookedDates={true} />
              </div>
            ) : (
              <div className="bg-white shadow-xl p-10 rounded-lg border border-gray-100">
                  <div className="mb-8 border-b border-gray-100 pb-6 flex justify-between items-end">
                   <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest font-medium mb-1">Selected Date</p>
                      <p className="text-2xl font-semibold text-black">{formatSelectedDate(selectedDate)}</p>
                   </div>
                   <button onClick={() => setFormStep('calendar')} className="text-blue-600 hover:text-blue-800 text-sm transition-colors flex items-center">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Change Date
                  </button>
                </div>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Full Name</label>
                        <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" placeholder="Jane Smith" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Email Address</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" placeholder="jane@infusion.com" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Telephone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" placeholder="+44 20 1234 5678" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Guest Count</label>
                        <input type="number" min="1" value={formData.attendees} onChange={(e) => setFormData({...formData, attendees: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" placeholder="150" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Start Time</label>
                        <input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">End Time</label>
                        <input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" />
                    </div>
                  </div>
                   <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Event Type</label>
                        <select value={formData.eventType} onChange={(e) => setFormData({...formData, eventType: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black">
                           <option value="">Select an event type...</option><option value="corporate">Corporate Event</option><option value="wedding">Wedding</option><option value="birthday">Private Celebration</option><option value="conference">Conference/Summit</option><option value="gala">Gala/Fundraiser</option><option value="other">Other</option>
                        </select>
                    </div>
                   <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Venue Location</label>
                        <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" placeholder="London, UK" />
                    </div>
                   <div className="group">
                        <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-black transition-colors">Project Brief / Details</label>
                        <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows="4" className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none bg-transparent transition-all text-black" placeholder="Any specific requirements, themes, or budget considerations?"></textarea>
                    </div>
                  <button onClick={handleFormSubmit} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 text-sm uppercase tracking-widest transition-all shadow-md shadow-blue-600/30 flex items-center justify-center mt-6 rounded-lg">
                    Submit Inquiry <Send className="w-4 h-4 ml-3" />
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
            <h1 className="text-5xl font-light text-center mb-6 text-black">Meet Our Team</h1>
            <p className="text-center text-gray-600 text-sm uppercase tracking-widest mb-16">The dedicated professionals behind every flawless event</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
        {teamMembers.map(m => (
          <div key={m.id} className="bg-white shadow-lg border border-gray-100 group hover:shadow-xl transition-all duration-300">
            <div className="relative h-72 overflow-hidden">
                <img src={m.image} alt={m.name} className={`w-full h-full object-cover ${m.imagePosition || 'object-center'} grayscale-[20%] group-hover:grayscale-0 transition-all duration-700`} />
            </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-semibold text-black mb-1">{m.name}</h3>
                    <p className="text-blue-600 font-medium mb-4 text-xs uppercase tracking-widest">{m.role}</p>
                    <p className="text-gray-600 mb-6 text-sm font-light leading-relaxed">{m.bio}</p>
                    <div className="flex justify-center space-x-4">
                       <a href={`mailto:${m.email}`} className="text-gray-500 hover:text-blue-600 transition"><Mail className="w-5 h-5" /></a>
                       <a href="#" className="text-gray-500 hover:text-blue-600 transition"><Linkedin className="w-5 h-5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="text-black border border-black hover:bg-black hover:text-white font-medium py-3 px-8 text-sm uppercase tracking-widest transition-all rounded-lg">
                Careers at INFUSION
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="min-h-screen bg-gray-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-light text-center mb-6 text-black">Our Services</h1>
            <p className="text-center text-gray-600 text-sm uppercase tracking-widest mb-16">Customized solutions for every event scale</p>
            <div className="mb-20">
              <div className="relative bg-white shadow-xl rounded-lg border border-gray-100">
                <div className="relative h-[500px] rounded-t-lg overflow-hidden">
                  <img src={pastEvents[carouselIndex].image} alt={pastEvents[carouselIndex].name} className="w-full h-full object-cover grayscale-[10%]" />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-12 text-white">
                      <h3 className="text-4xl font-semibold mb-2">{pastEvents[carouselIndex].name}</h3>
                      <div className="flex gap-8 text-blue-300 text-sm uppercase tracking-widest font-medium">
                        <p className="flex items-center"><Calendar className="w-4 h-4 mr-2" />{new Date(pastEvents[carouselIndex].date).toLocaleDateString('en-GB')}</p>
                        <p className="flex items-center"><Users className="w-4 h-4 mr-2" />{pastEvents[carouselIndex].attendees} Guests</p>
                      </div>
                  </div>
                </div>
                <button onClick={() => setCarouselIndex((carouselIndex - 1 + pastEvents.length) % pastEvents.length)} className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % pastEvents.length)} className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[{ title: 'Corporate', icon: '🏢', desc: 'Conferences, product launches, and employee recognition events.' }, { title: 'Social & Private', icon: '🥂', desc: 'Anniversaries, milestone birthdays, and exclusive gatherings.' }, { title: 'Weddings', icon: '💍', desc: 'Bespoke design and execution for unforgettable ceremonies.' }].map((s, i) => (
                <div key={i} className="bg-white p-10 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-2 border-blue-600 rounded-lg">
                  <div className="text-4xl mb-6 text-blue-600">{s.icon}</div>
                  <h3 className="text-xl font-semibold text-black mb-3">{s.title}</h3>
                  <p className="text-gray-600 font-light leading-relaxed text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => setCurrentPage('contact')} className="bg-blue-600 text-white hover:bg-blue-700 font-medium py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-md rounded-lg">
                Request Service Details
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'blog' && (
        <div className="min-h-screen bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-light text-center mb-6 text-black">Insights & Resources</h1>
            <p className="text-center text-gray-600 text-sm uppercase tracking-widest mb-16">The latest in event strategy and design trends</p>
            {selectedBlogPost ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedBlogPost(null)} className="text-blue-600 hover:text-black font-medium uppercase text-xs tracking-widest flex items-center mb-8 transition-colors">
                  <ChevronLeft className="w-4 h-4 mr-1" /> Back to Articles
                </button>
                <div className="bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100">
                  <div className="h-96 relative">
                      <img src={selectedBlogPost.image} alt={selectedBlogPost.title} className="w-full h-full object-cover" />
                  </div>
          <div className="p-10">
            <p className="text-gray-500 font-medium mb-4 text-xs uppercase tracking-widest">{new Date(selectedBlogPost.date).toLocaleDateString('en-GB')}</p>
                    <h2 className="text-4xl font-semibold text-black mb-6">{selectedBlogPost.title}</h2>
                    <div className="w-10 h-0.5 bg-blue-600 mb-6"></div>
                    <p className="text-gray-700 text-lg leading-loose font-light">{selectedBlogPost.content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
                  {blogPosts.map(p => (
                    <div key={p.id} className="bg-white shadow-lg hover:shadow-xl transition-all cursor-pointer group rounded-lg border border-gray-100" onClick={() => setSelectedBlogPost(p)}>
                      <div className="h-64 overflow-hidden relative rounded-t-lg">
                         <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      <div className="p-6">
                        <p className="text-gray-500 text-xs font-medium mb-3 uppercase tracking-widest">{new Date(p.date).toLocaleDateString('en-GB')}</p>
                        <h3 className="text-xl font-semibold text-black mb-4 group-hover:text-blue-600 transition-colors">{p.title}</h3>
                        <p className="text-gray-600 mb-6 text-sm line-clamp-2 font-light">{p.excerpt}</p>
                        <span className="text-black border-b border-blue-300 pb-1 text-xs uppercase tracking-widest font-medium hover:border-black">Read Article &rarr;</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="bg-black text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <div className="mb-4 flex justify-center">
               <img src={infusionLogo} alt="INFUSION" className="h-48 brightness-0 invert opacity-70" />
           </div>
          <p className="text-sm font-light mb-1">© 2025 INFUSION Events.</p>
          <p className="text-xs uppercase tracking-widest text-blue-600 font-medium">Event Management Services</p>
        </div>
      </footer>
    </div>
  );
};

export default App;