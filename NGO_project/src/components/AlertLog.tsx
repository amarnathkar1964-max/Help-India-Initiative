import { motion } from 'motion/react';
import { MessageSquareDot, CheckCircle2 } from 'lucide-react';
import { Alert } from '../types';

interface AlertLogProps {
  alerts: Alert[];
}

export default function AlertLog({ alerts }: AlertLogProps) {
  return (
    <section className="py-20 bg-brand-bg/20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-brand-accent">Real-Time Alerts Log</h2>
        
        <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] shadow-xl border border-brand-accent/5 overflow-hidden">
          <div className="p-6 bg-brand-bg/40 border-b flex items-center justify-between">
            <span className="text-xs font-black tracking-widest uppercase text-brand-accent/50">WhatsApp / SMS Activity</span>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-success/10 text-success rounded-full text-[10px] font-bold">
               <div className="w-1.5 h-1.5 bg-success rounded-full animate-blink" />
               Live Hub
            </div>
          </div>
          
          <div className="p-2">
            {alerts.length === 0 ? (
               <div className="py-20 text-center">
                 <p className="text-brand-accent/30 italic">No activity yet. Alerts are triggered on urgent needs.</p>
               </div>
            ) : (
              alerts.map((alert, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4 p-4 border-b border-brand-bg last:border-none hover:bg-brand-bg/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0">
                    <MessageSquareDot className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-brand-accent">
                      {alert.name} <span className="font-normal text-brand-accent/60">notified about:</span> {alert.need}
                    </p>
                    <p className="text-[10px] font-bold text-brand-accent/30 uppercase tracking-widest mt-0.5">{alert.time}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-success bg-success/5 px-3 py-1 rounded-full shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    DELIVERED
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
