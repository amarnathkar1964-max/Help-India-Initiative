import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Send, Crosshair } from 'lucide-react';
import { Need, AIAnalysisResult } from '../types';
import { isWithinTrichy, cn } from '../lib/utils';

interface RequestFormProps {
  onSubmit: (need: Omit<Need, 'id' | 'time' | 'volunteersMatched'>) => void;
  autofillData: AIAnalysisResult | null;
  lat: string;
  lng: string;
  onUseCurrentLocation: () => void;
}

export default function RequestForm({ onSubmit, autofillData, lat, lng, onUseCurrentLocation }: RequestFormProps) {
  const [title, setTitle] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('');
  const [urgency, setUrgency] = useState('');
  const [volunteersNeeded, setVolunteersNeeded] = useState('');

  useEffect(() => {
    if (autofillData) {
      setTitle(autofillData.summary);
      setCategory(autofillData.category);
      setUrgency(autofillData.urgency);
      setVolunteersNeeded(autofillData.volunteers_needed.toString());
    }
  }, [autofillData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const l = parseFloat(lat);
    const g = parseFloat(lng);

    if (isNaN(l) || isNaN(g)) {
      alert("Please select a location on the map first.");
      return;
    }

    if (!isWithinTrichy(l, g)) {
      alert("Error: Location must be within Trichy region.");
      return;
    }

    onSubmit({
      title,
      phoneNumber: phone,
      category,
      urgency: urgency as any,
      volunteersNeeded: parseInt(volunteersNeeded),
      lat: l,
      lng: g,
    });

    setTitle('');
    setPhone('');
    setCategory('');
    setUrgency('');
    setVolunteersNeeded('');
  };

  return (
    <section id="submit-need" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4 text-brand-accent">Submit a Community Need</h2>
        <p className="text-center text-brand-accent/60 mb-12 max-w-2xl mx-auto">
          Need assistance or know someone who does? Fill out the form below. For critical emergencies, always contact local authorities first.
        </p>

        <div className="max-w-xl mx-auto bg-brand-bg/20 p-8 lg:p-12 rounded-[2.5rem] border border-brand-accent/5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase tracking-widest text-brand-accent/40 ml-1">Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Relief Food for Sector 4"
                required
                className="w-full px-5 py-4 bg-white rounded-2xl border-transparent shadow-sm focus:ring-success focus:border-success transition-all"
              />
            </div>

            <div className="space-y-1.5">
               <label className="text-xs font-black uppercase tracking-widest text-brand-accent/40 ml-1">Contact Phone</label>
               <div className="relative">
                 <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-accent/30" />
                 <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Contact Number"
                  required
                  className="w-full pl-14 pr-5 py-4 bg-white rounded-2xl border-transparent shadow-sm focus:ring-success focus:border-success transition-all"
                />
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-widest text-brand-accent/40 ml-1">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full px-5 py-4 bg-white rounded-2xl border-transparent shadow-sm focus:ring-success focus:border-success transition-all appearance-none"
                >
                  <option value="" disabled>Select Category</option>
                  <option value="Food">Food</option>
                  <option value="Health">Health</option>
                  <option value="Education">Education</option>
                  <option value="Shelter">Shelter</option>
                  <option value="Transport">Transport</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-widest text-brand-accent/40 ml-1">Urgency</label>
                <select 
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  required
                  className="w-full px-5 py-4 bg-white rounded-2xl border-transparent shadow-sm focus:ring-success focus:border-success transition-all appearance-none"
                >
                  <option value="" disabled>Select Urgency</option>
                  <option value="HIGH">High</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="LOW">Low</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase tracking-widest text-brand-accent/40 ml-1">Volunteers Needed</label>
              <input 
                type="number" 
                value={volunteersNeeded}
                onChange={(e) => setVolunteersNeeded(e.target.value)}
                placeholder="Number of people required"
                min="1"
                required
                className="w-full px-5 py-4 bg-white rounded-2xl border-transparent shadow-sm focus:ring-success focus:border-success transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase tracking-widest text-brand-accent/40 ml-1">Location Coordinates</label>
              <div className="grid grid-cols-2 gap-3 mb-3">
                 <div className="relative">
                   <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-accent/30" />
                   <input type="text" value={lat} readOnly placeholder="Lat" className="w-full pl-10 pr-4 py-3 bg-white/50 rounded-xl border border-brand-accent/5 text-sm" />
                 </div>
                 <div className="relative">
                   <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-accent/30" />
                   <input type="text" value={lng} readOnly placeholder="Lng" className="w-full pl-10 pr-4 py-3 bg-white/50 rounded-xl border border-brand-accent/5 text-sm" />
                 </div>
              </div>
              <button 
                type="button" 
                onClick={onUseCurrentLocation}
                className="w-full py-3 bg-[#e0e7e0] text-brand-accent text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-brand-accent hover:text-white transition-all shadow-sm"
              >
                <Crosshair className="w-4 h-4" />
                Capture My Precise Location
              </button>
            </div>

            <button 
              type="submit" 
              className="w-full mt-6 bg-brand-accent text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-brand-accent/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
            >
              <Send className="w-5 h-5" />
              Submit Community Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
