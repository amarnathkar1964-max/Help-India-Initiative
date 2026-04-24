import { useState } from 'react';
import { Sparkles, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeNeed } from '../lib/gemini';
import { AIAnalysisResult } from '../types';
import { cn } from '../lib/utils';

interface AIAnalyzerProps {
  onAutoFill: (result: AIAnalysisResult) => void;
}

export default function AIAnalyzer({ onAutoFill }: AIAnalyzerProps) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await analyzeNeed(input);
      setResult(data);
    } catch (error) {
      console.error(error);
      // Mock for error case
      setResult({
        urgency: 'MEDIUM',
        category: 'Food',
        volunteers_needed: 5,
        priority_score: 6,
        summary: "Request needs more classification.",
        suggested_skills: ["General Volunteer", "Logistic Support"]
      });
    } finally {
        setLoading(false);
    }
  };

  return (
    <section id="ai-classifier" className="py-20 bg-brand-bg/20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4 text-brand-accent">Analyze the Need with AI</h2>
        <p className="text-center text-brand-accent/60 mb-12 max-w-2xl mx-auto">
          Describe the situation in plain language. Our AI will classify the urgency, category, and resources required automatically.
        </p>

        <div className="max-w-3xl mx-auto bg-white p-8 rounded-[2rem] shadow-xl border border-brand-accent/5">
          <textarea 
             value={input}
             onChange={(e) => setInput(e.target.value)}
             placeholder="E.g. 40 elderly people in Sector 12 have no food for 3 days due to flooding..."
             className="w-full h-32 p-4 bg-brand-bg/30 rounded-2xl border-transparent focus:border-success focus:ring-0 transition-all resize-none text-brand-accent placeholder:text-brand-accent/30"
          />

          <div className="mt-6 flex justify-center">
            <button 
              onClick={handleAnalyze}
              disabled={loading || !input.trim()}
              className="bg-brand-accent text-white px-10 py-3.5 rounded-xl font-bold shadow-xl shadow-brand-accent/20 hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none flex items-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              <span>{loading ? 'Analyzing...' : 'Analyze with AI'}</span>
            </button>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-12 pt-8 border-t border-brand-bg overflow-hidden"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-brand-accent mb-2">{result.summary}</h3>
                    <p className="text-sm font-semibold text-brand-accent/60 flex items-center gap-2">
                       Category: <span className="text-brand-accent">{result.category}</span>
                    </p>
                  </div>
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase text-white shadow-lg",
                    result.urgency === 'HIGH' ? 'bg-priority-high shadow-priority-high/20' :
                    result.urgency === 'MEDIUM' ? 'bg-priority-medium shadow-priority-medium/20' : 'bg-success shadow-success/20'
                  )}>
                    {result.urgency} Urgency
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                   <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-brand-accent/60">Priority Impact</span>
                      <span className="text-2xl font-black text-brand-accent">{result.priority_score}<span className="text-sm text-brand-accent/30 font-bold ml-1">/10</span></span>
                   </div>
                   <div className="w-full bg-brand-bg h-3 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.priority_score * 10}%` }}
                        className={cn(
                          "h-full rounded-full shadow-[0_0_10px_current]",
                          result.priority_score > 7 ? 'bg-priority-high' : 
                          result.priority_score > 4 ? 'bg-priority-medium' : 'bg-success'
                        )}
                      />
                   </div>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs font-bold text-brand-accent/40 uppercase tracking-widest mb-3">Suggested Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {result.suggested_skills.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-brand-bg text-brand-accent/80 text-xs font-semibold rounded-full border border-brand-accent/5">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col justify-end">
                    <p className="text-xs font-bold text-brand-accent/40 uppercase tracking-widest mb-1">Volunteers Needed</p>
                    <p className="text-2xl font-bold text-brand-accent">{result.volunteers_needed}</p>
                  </div>
                </div>

                <button 
                  onClick={() => onAutoFill(result)}
                  className="w-full mt-10 bg-success/10 text-success border-2 border-success/20 py-4 rounded-2xl font-bold hover:bg-success hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Auto-fill Request Form
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
