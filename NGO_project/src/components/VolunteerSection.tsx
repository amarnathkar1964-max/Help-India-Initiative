import React, { useState, useRef } from 'react';
import { User, ShieldCheck, Download, Share2, MapPin, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import html2canvas from 'html2canvas';
import { Volunteer } from '../types';
import { cn, isWithinTrichy } from '../lib/utils';

interface VolunteerSectionProps {
  user: any;
  volunteer: Volunteer | null;
  onRegister: (data: Omit<Volunteer, 'id' | 'timestamp' | 'score' | 'email'>) => void;
  onSignIn: () => void;
}

export default function VolunteerSection({ user, volunteer, onRegister, onSignIn }: VolunteerSectionProps) {
  const [activeTab, setActiveTab] = useState<'register' | 'login'>('register');
  const [name, setName] = useState(user?.displayName || '');
  const [skills, setSkills] = useState('');
  const [availability, setAvailability] = useState('');
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [gpsStatus, setGpsStatus] = useState<string>('');
  const [capturing, setCapturing] = useState(false);
  const passportRef = useRef<HTMLDivElement>(null);

  const handleCaptureGPS = () => {
    setCapturing(true);
    setGpsStatus('Acquiring coordinates...');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const l = p.coords.latitude;
        const g = p.coords.longitude;
        if (!isWithinTrichy(l, g)) {
          setGpsStatus('Error: Location outside Trichy region.');
          setCapturing(false);
          return;
        }
        setLat(l);
        setLng(g);
        setGpsStatus(`Connected: ${l.toFixed(4)}, ${g.toFixed(4)}`);
        setCapturing(false);
      },
      (err) => {
        setGpsStatus('GPS Error. Please allow access.');
        setCapturing(false);
      }
    );
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lat || !lng) {
      alert("Location is mandatory! Please capture your GPS coordinates.");
      return;
    }
    onRegister({
      name,
      skills: skills.split(',').map(s => s.trim().toLowerCase()),
      availability,
      lat,
      lng,
    });
  };

  const downloadPassport = async () => {
    if (!passportRef.current) return;
    const canvas = await html2canvas(passportRef.current, { backgroundColor: '#E8EDE6', scale: 2 });
    const link = document.createElement('a');
    link.download = `Volunteer_Passport_${volunteer?.id}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const sharePassport = () => {
    const text = `I just joined HELP INDIA INTIATIVE as a Volunteer! 🌟`;
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <section id="register-volunteer" className="py-20 bg-brand-bg/10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-brand-accent">
          {volunteer ? 'Your Volunteer Passport' : 'Volunteer with Us'}
        </h2>

        {!volunteer ? (
          <div className="max-w-xl mx-auto">
             <div className="flex bg-white p-1 rounded-2xl mb-8 shadow-sm border border-brand-accent/5">
                <button 
                  onClick={() => setActiveTab('register')}
                  className={cn(
                    "flex-1 py-3 text-sm font-bold rounded-xl transition-all",
                    activeTab === 'register' ? 'bg-brand-accent text-white shadow-lg' : 'text-brand-accent/50 hover:bg-brand-bg'
                  )}
                >
                  New Registration
                </button>
                <button 
                  onClick={() => setActiveTab('login')}
                  className={cn(
                    "flex-1 py-3 text-sm font-bold rounded-xl transition-all",
                    activeTab === 'login' ? 'bg-brand-accent text-white shadow-lg' : 'text-brand-accent/50 hover:bg-brand-bg'
                  )}
                >
                  Sign In
                </button>
             </div>

             <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-xl border border-brand-accent/5">
                {activeTab === 'register' ? (
                  <>
                    {!user ? (
                      <div className="text-center py-8">
                        <User className="w-16 h-16 text-brand-accent/10 mx-auto mb-6" />
                        <p className="text-brand-accent/70 mb-8 font-medium">To join our community, please sign in with your Google account first.</p>
                        <button 
                          onClick={onSignIn}
                          className="w-full bg-white border-2 border-brand-accent/10 py-4 rounded-xl font-bold text-brand-accent hover:bg-brand-bg transition-all flex items-center justify-center gap-3"
                        >
                           <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                           Sign in with Google
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleRegister} className="space-y-6">
                        <div className="space-y-1.5">
                          <label className="text-xs font-black tracking-widest text-brand-accent/40 uppercase ml-1">Full Name</label>
                          <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full px-5 py-4 bg-brand-bg/20 rounded-2xl border-transparent focus:ring-success focus:border-success transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black tracking-widest text-brand-accent/40 uppercase ml-1">Skills (comma separated)</label>
                          <input 
                            type="text" 
                            value={skills}
                            onChange={(e) => setSkills(e.target.value)}
                            placeholder="e.g. Cooking, First Aid, Teaching"
                            required
                            className="w-full px-5 py-4 bg-brand-bg/20 rounded-2xl border-transparent focus:ring-success focus:border-success transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-black tracking-widest text-brand-accent/40 uppercase ml-1">Availability</label>
                          <input 
                            type="text" 
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                            placeholder="e.g. Weekends, Evenings"
                            required
                            className="w-full px-5 py-4 bg-brand-bg/20 rounded-2xl border-transparent focus:ring-success focus:border-success transition-all"
                          />
                        </div>
                        
                        <div className="pt-2">
                           {gpsStatus && (
                             <p className={cn(
                               "text-xs font-bold mb-3 flex items-center gap-1.5",
                               gpsStatus.includes('Connected') ? 'text-success' : 'text-priority-high'
                             )}>
                               {gpsStatus.includes('Connected') ? <ShieldCheck className="w-4 h-4" /> : null}
                               {gpsStatus}
                             </p>
                           )}
                           <button 
                            type="button" 
                            onClick={handleCaptureGPS}
                            className="w-full py-4 bg-white border-2 border-dashed border-brand-accent/20 rounded-2xl font-bold text-brand-accent hover:border-success hover:text-success transition-all flex items-center justify-center gap-3"
                          >
                            {capturing ? <Loader2 className="w-5 h-5 animate-spin" /> : <MapPin className="w-5 h-5" />}
                            Capture GPS Coordinates
                          </button>
                        </div>

                        <button 
                          type="submit" 
                          className="w-full bg-brand-accent text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-brand-accent/20 hover:-translate-y-1 transition-all"
                        >
                          Join the Initiative
                        </button>
                      </form>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8">
                     <p className="text-brand-accent/70 mb-8 font-medium">Already registered? Sign in with your account to access your stats.</p>
                     <button 
                        onClick={onSignIn}
                        className="w-full bg-white border-2 border-brand-accent/10 py-4 rounded-xl font-bold text-brand-accent hover:bg-brand-bg transition-all flex items-center justify-center gap-3"
                      >
                         <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                         Sign in with Google
                      </button>
                  </div>
                )}
             </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               ref={passportRef}
               className="w-full max-w-sm bg-white rounded-[2.5rem] p-10 shadow-2xl border border-brand-accent/5 text-center relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-success/5 rounded-full -mr-16 -mt-16 blur-3xl" />
               
               <div className="w-24 h-24 bg-brand-accent rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-brand-accent/20">
                 {volunteer.name.split(' ').map(n => n[0]).join('').toUpperCase()}
               </div>
               
               <h3 className="text-2xl font-black text-brand-accent mb-1">{volunteer.name}</h3>
               <p className="text-xs font-bold tracking-widest text-brand-accent/30 uppercase mb-8">{volunteer.id}</p>
               
               <div className="space-y-6 text-left">
                  <div>
                    <p className="text-[10px] font-black tracking-[0.2em] text-brand-accent/40 uppercase mb-2">My Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {volunteer.skills.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-brand-bg text-brand-accent rounded-lg text-[10px] font-bold border border-brand-accent/5">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-end gap-4">
                     <div className="flex-1">
                        <p className="text-[10px] font-black tracking-[0.2em] text-brand-accent/40 uppercase mb-2">Availability</p>
                        <span className="px-3 py-1 bg-brand-accent text-white rounded-lg text-[10px] font-bold">
                          {volunteer.availability}
                        </span>
                     </div>
                     <div className="text-right">
                        <p className="text-[10px] font-black tracking-[0.2em] text-brand-accent/40 uppercase mb-1">Impact Score</p>
                        <p className="text-2xl font-black text-brand-accent flex items-center justify-end gap-1">
                          0 <Sparkles className="w-4 h-4 text-priority-medium" />
                        </p>
                     </div>
                  </div>
               </div>

               <div className="mt-12 flex gap-3">
                  <button onClick={sharePassport} className="flex-1 py-3 bg-white border-2 border-brand-accent/10 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-brand-bg transition-all">
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                  <button onClick={downloadPassport} className="flex-1 py-3 bg-brand-accent text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-brand-accent/10 transition-all">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
               </div>
            </motion.div>
            
            <button 
              className="mt-12 bg-white px-8 py-3 rounded-full font-bold text-brand-accent/60 text-sm hover:text-brand-accent transition-all"
              onClick={() => window.location.href = '#live-map'}
            >
              Explore Nearby Needs
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
