import { motion } from 'motion/react';
import { ShieldCheck, MapPin, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <header className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-white to-brand-bg/30">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        <div className="flex-1 max-w-2xl z-10">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold tracking-[0.3em] uppercase text-brand-accent/60 mb-4"
          >
            Help India Initiative
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold text-brand-accent leading-[1.1] mb-6"
          >
            Smart Resource Allocation for <span className="text-success">Communities</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-brand-accent/70 mb-8 max-w-lg leading-relaxed"
          >
            Match volunteers with urgent needs, visualized in real-time. Join our network of over 247 volunteers across India.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#submit-need" className="bg-brand-accent text-white px-8 py-3.5 rounded-xl font-bold shadow-xl shadow-brand-accent/20 hover:-translate-y-1 transition-all">
              Submit a Need
            </a>
            <a href="#live-map" className="bg-white border-2 border-brand-accent/10 px-8 py-3.5 rounded-xl font-bold hover:bg-brand-bg transition-all">
              Live Map
            </a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex items-center gap-4 text-sm font-semibold text-brand-accent/60"
          >
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-priority-high/10 text-priority-high rounded-full border border-priority-high/20">
              <div className="w-2 h-2 bg-priority-high rounded-full animate-blink" />
              <span>3 urgent needs reported recently</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 50, rotateY: 20 }}
          animate={{ opacity: 1, x: 0, rotateY: -15 }}
          transition={{ duration: 1, type: 'spring' }}
          className="flex-1 perspective-[1000px] flex justify-center lg:justify-end"
        >
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[280px] h-[570px] bg-[#0D170D] rounded-[3rem] p-3 shadow-2xl relative"
          >
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#0D170D] rounded-b-[1.5rem] z-20 flex items-center justify-center">
              <div className="w-10 h-1 bg-white/20 rounded-full" />
            </div>

            <div className="w-full h-full bg-[#F1F8F1] rounded-[2.2rem] overflow-hidden relative shadow-inner">
               {/* Map Background Simulation */}
               <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: 'url("https://picsum.photos/seed/trichy-map/280/570")' }}>
                 <div className="absolute inset-0 bg-black/5" />
               </div>

               {/* Map Pins */}
               <MapPinIcon className="absolute top-32 left-20 text-priority-high p-1 w-6 h-6 bg-white rounded-full shadow-lg" />
               <MapPinIcon className="absolute top-64 left-40 text-priority-medium p-1 w-6 h-6 bg-white rounded-full shadow-lg" />
               <MapPinIcon className="absolute top-96 left-16 text-success p-1 w-6 h-6 bg-white rounded-full shadow-lg" />

               {/* Live Badge */}
               <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-black/80 px-3 py-1 rounded-full flex items-center gap-1.5 text-[10px] font-bold text-white uppercase tracking-wider">
                 <div className="w-1.5 h-1.5 bg-success rounded-full animate-blink" />
                 Live Operations
               </div>

               {/* Notification Simulation */}
               <motion.div 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 2 }}
                 className="absolute bottom-6 left-3 right-3 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 border border-brand-accent/5"
               >
                 <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success">
                   <ShieldCheck className="w-6 h-6" />
                 </div>
                 <div className="flex-1">
                   <p className="text-[10px] font-black text-brand-accent uppercase tracking-tight">Match Found</p>
                   <p className="text-[11px] font-medium text-brand-accent/60">Rahul S. is 1.2km away</p>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Canvas elements could be replaced with CSS patterns for performance */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-success/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-priority-high/10 blur-[120px] rounded-full" />
      </div>
    </header>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <MapPin className="w-full h-full" />
      <div className="absolute inset-0 animate-ping opacity-40 bg-current rounded-full" />
    </div>
  );
}
