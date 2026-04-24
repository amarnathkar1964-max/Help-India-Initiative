import { useState, useEffect } from 'react';
import { Heart, Menu, X, Bell, User, LogOut, HelpCircle, Plus, Users, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface NavbarProps {
  onOpenDonation: () => void;
  user: any;
  onSignIn: () => void;
  onSignOut: () => void;
}

export default function Navbar({ onOpenDonation, user, onSignIn, onSignOut }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#dashboard', icon: HelpCircle },
    { name: 'Live Map', href: '#live-map', icon: MapPin },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full h-[72px] z-[1000] transition-all duration-300 border-b",
      scrolled ? "bg-white/95 backdrop-blur-md border-brand-accent/10 shadow-sm" : "bg-transparent border-transparent"
    )}>
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a href="#" className="flex items-center gap-2 font-bold text-brand-accent tracking-tighter">
            <div className="w-8 h-8 rounded-lg bg-success flex items-center justify-center text-white">
              <Plus className="w-5 h-5" />
            </div>
            <span className="hidden sm:block">HELP INDIA INTIATIVE</span>
          </a>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-brand-accent/80 hover:text-success transition-colors flex items-center gap-1.5">
              <link.icon className="w-4 h-4" />
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenDonation}
            className="flex items-center gap-2 bg-priority-high text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-priority-high/20 hover:scale-105 active:scale-95 transition-all"
          >
            <Heart className="w-4 h-4 fill-current animate-heartbeat" />
            <span>Donate</span>
          </button>

          <div className="hidden lg:flex items-center gap-2 ml-2">
            {!user ? (
              <button 
                onClick={onSignIn}
                className="p-2 text-brand-accent/70 hover:text-brand-accent transition-colors"
                title="Sign In"
              >
                <User className="w-5 h-5" />
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button 
                    onClick={() => setIsNotifOpen(!isNotifOpen)}
                    className="p-2 text-brand-accent/70 hover:text-brand-accent transition-colors relative"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-priority-high rounded-full border-2 border-white" />
                  </button>
                  
                  <AnimatePresence>
                    {isNotifOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-4 w-80 bg-white border border-brand-accent/10 rounded-xl shadow-2xl overflow-hidden"
                      >
                        <div className="p-4 bg-brand-bg/50 border-b flex justify-between items-center">
                          <span className="font-bold text-sm">Notifications</span>
                          <button className="text-xs text-success font-semibold hover:underline">Mark all read</button>
                        </div>
                        <div className="max-h-80 overflow-y-auto p-2">
                          <p className="text-center py-8 text-sm text-brand-accent/50 italic">No new messages</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <img 
                  src={user.photoURL} 
                  alt={user.displayName} 
                  className="w-8 h-8 rounded-full border border-brand-accent/10"
                />
                <button 
                  onClick={onSignOut}
                  className="text-xs text-brand-accent/50 hover:text-brand-accent transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
            
            <button className="p-2 text-brand-accent/70 hover:text-brand-accent transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>

          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-[72px] left-0 w-full bg-white border-b shadow-xl p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-semibold flex items-center gap-3 p-2 rounded-lg hover:bg-brand-bg transition-colors"
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </a>
            ))}
            <hr className="my-2 border-brand-accent/5" />
            {!user ? (
               <button 
                onClick={() => { onSignIn(); setIsMenuOpen(false); }}
                className="text-lg font-semibold flex items-center gap-3 p-2 rounded-lg hover:bg-brand-bg transition-colors text-left w-full"
              >
                <User className="w-5 h-5" />
                Sign In with Google
              </button>
            ) : (
              <button 
                onClick={() => { onSignOut(); setIsMenuOpen(false); }}
                className="text-lg font-semibold flex items-center gap-3 p-2 rounded-lg hover:bg-brand-bg transition-colors text-left w-full text-priority-high"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
