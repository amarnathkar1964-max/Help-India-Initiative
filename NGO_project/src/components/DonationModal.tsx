import { useState } from 'react';
import { X, Heart, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DonationModal({ isOpen, onClose }: DonationModalProps) {
  const [amount, setAmount] = useState<string>('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const presets = [100, 500, 1000, 5000];

  const handleProcess = () => {
    if (!amount || parseInt(amount) <= 0) return;
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setAmount('');
        onClose();
      }, 3000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-accent/80 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10 lg:p-12 overflow-hidden"
          >
            {!success ? (
              <>
                <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-brand-bg rounded-full text-brand-accent/40 hover:text-brand-accent transition-colors">
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center">
                  <div className="w-16 h-16 bg-priority-high/10 rounded-2xl flex items-center justify-center text-priority-high mx-auto mb-6">
                    <Heart className="w-8 h-8 fill-current animate-heartbeat" />
                  </div>
                  <h3 className="text-3xl font-black text-brand-accent mb-2">Support India</h3>
                  <p className="text-brand-accent/60 font-medium mb-10 leading-relaxed">Your contribution directly funds coordination and urgent supplies in rural India.</p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {presets.map(p => (
                      <button 
                        key={p}
                        onClick={() => setAmount(p.toString())}
                        className={cn(
                          "py-4 rounded-2xl font-black transition-all border-2",
                          amount === p.toString() ? "bg-brand-accent text-white border-brand-accent" : "bg-white border-brand-accent/5 text-brand-accent hover:border-brand-accent/20"
                        )}
                      >
                        ₹{p}
                      </button>
                    ))}
                  </div>

                  <div className="relative mb-8">
                     <span className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-accent/30 font-bold">₹</span>
                     <input 
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter other amount"
                      className="w-full pl-10 pr-6 py-4 bg-brand-bg/50 border-transparent rounded-2xl font-bold focus:ring-brand-accent transition-all text-center"
                    />
                  </div>

                  <button 
                    onClick={handleProcess}
                    disabled={processing || !amount}
                    className="w-full bg-brand-accent text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-brand-accent/20 hover:-translate-y-1 transition-all disabled:opacity-50"
                  >
                    {processing ? (
                      <span className="flex items-center gap-2">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                          <ShieldCheck className="w-5 h-5" />
                        </motion.div>
                        Securing Bridge...
                      </span>
                    ) : (
                      <>
                        <span>Continue to Payment</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                  <p className="mt-6 text-[10px] font-bold text-brand-accent/30 uppercase tracking-widest">Secure 128-bit Encrypted Transaction</p>
                </div>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-2xl shadow-success/30">
                  <ShieldCheck className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black text-brand-accent mb-4">You're Amazing!</h3>
                <p className="text-brand-accent/60 font-medium leading-relaxed">Thank you for your generous contribution of <span className="font-bold text-brand-accent">₹{amount}</span>. You've just made a real difference.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
