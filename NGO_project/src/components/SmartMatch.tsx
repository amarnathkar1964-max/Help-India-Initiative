import { useState, useEffect } from 'react';
import { Zap, BellRing, CheckCheck, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Need, Volunteer } from '../types';
import { cn } from '../lib/utils';

interface SmartMatchProps {
  needs: Need[];
  volunteers: Volunteer[];
  onNotify: (volName: string, needTitle: string, email: string) => void;
}

export default function SmartMatch({ needs, volunteers, onNotify }: SmartMatchProps) {
  const [matches, setMatches] = useState<any[]>([]);
  const [matching, setMatching] = useState(false);

  const performMatch = () => {
    setMatching(true);
    setTimeout(() => {
      const results: any[] = [];
      needs.forEach(need => {
        volunteers.forEach(vol => {
          const skillOverlap = vol.skills.filter(s => 
            need.title.toLowerCase().includes(s.toLowerCase()) || 
            need.category.toLowerCase().includes(s.toLowerCase())
          ).length;
          
          const urgencyWeight = need.urgency === 'HIGH' ? 1.0 : (need.urgency === 'MEDIUM' ? 0.6 : 0.2);
          const recency = 1 - ( (Date.now() - need.time) / (1000 * 60 * 60 * 24 * 30) ); 
          
          const score = Math.round( (skillOverlap * 50) + (urgencyWeight * 30) + (Math.max(0, recency) * 20) );
          if (score > 30) {
            results.push({ need, vol, score });
          }
        });
      });
      results.sort((a, b) => b.score - a.score);
      setMatches(results.slice(0, 5));
      setMatching(false);
    }, 1500);
  };

  useEffect(() => {
    if (needs.length > 0 && volunteers.length > 0) {
      performMatch();
    }
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4 text-brand-accent">Smart Volunteer Matching</h2>
        <p className="text-center text-brand-accent/60 mb-12 max-w-2xl mx-auto">
          Our AI analyzes skills, proximity, and urgency to suggest the best matches for every community need.
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-12">
            <button 
              onClick={performMatch}
              disabled={matching}
              className="bg-brand-accent text-white px-8 py-3.5 rounded-xl font-bold shadow-xl shadow-brand-accent/20 hover:-translate-y-1 active:scale-95 transition-all flex items-center gap-2"
            >
              {matching ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5 text-success fill-current" />}
              <span>{matching ? 'Matching...' : 'Run Smart Match Engine'}</span>
            </button>
          </div>

          <div className="space-y-4">
             <AnimatePresence mode="popLayout">
               {matches.length === 0 ? (
                 <p className="text-center py-12 text-brand-accent/30 italic">No strong matches found. Try adding more needs or volunteers.</p>
               ) : (
                 matches.map((m, i) => (
                   <motion.div 
                     key={`${m.need.id}-${m.vol.id}`}
                     initial={{ opacity: 0, x: -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: i * 0.1 }}
                     className={cn(
                       "bg-white p-6 rounded-3xl border flex flex-col md:flex-row items-center gap-6 transition-all",
                       i === 0 ? "border-success/30 shadow-xl shadow-success/5 bg-success/[0.02]" : "border-brand-accent/5 shadow-sm"
                     )}
                   >
                     <div className="flex-1 text-center md:text-left">
                        <h4 className="text-lg font-black text-brand-accent mb-1">{m.need.title}</h4>
                        <p className="text-xs font-bold text-brand-accent/50 uppercase tracking-widest">
                          Highly Compatible with <span className="text-brand-accent">{m.vol.name}</span>
                        </p>
                     </div>

                     <div className="flex flex-col items-center md:items-end gap-2 px-6 border-x border-brand-accent/5">
                        <div className="flex items-center gap-2">
                           <span className={cn(
                             "text-xl font-black",
                             m.score > 80 ? 'text-success' : 'text-priority-medium'
                           )}>{m.score}%</span>
                           <span className="text-[10px] font-bold text-brand-accent/40 uppercase">Match</span>
                        </div>
                        <div className="w-24 h-1.5 bg-brand-bg rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${m.score}%` }}
                             className={cn(
                               "h-full rounded-full",
                               m.score > 80 ? 'bg-success' : 'bg-priority-medium'
                             )}
                           />
                        </div>
                     </div>

                     <div className="w-full md:w-auto">
                        <NotifyButton 
                          onClick={() => onNotify(m.vol.name, m.need.title, m.vol.email)}
                        />
                     </div>
                   </motion.div>
                 ))
               )}
             </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function NotifyButton({ onClick }: { onClick: () => void }) {
  const [sent, setSent] = useState(false);

  const handleClick = () => {
    setSent(true);
    onClick();
  };

  return (
    <button 
      onClick={handleClick}
      disabled={sent}
      className={cn(
        "w-full px-8 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2",
        sent ? "bg-success/10 text-success border-2 border-success/20" : "bg-white border-2 border-brand-accent/10 text-brand-accent hover:bg-brand-accent hover:text-white"
      )}
    >
      {sent ? (
        <>
          <CheckCheck className="w-4 h-4" />
          <span>Notified</span>
        </>
      ) : (
        <>
          <BellRing className="w-4 h-4" />
          <span>Notify Volunteer</span>
        </>
      )}
    </button>
  );
}
