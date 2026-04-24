/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NeedMap from './components/NeedMap';
import AIAnalyzer from './components/AIAnalyzer';
import RequestForm from './components/RequestForm';
import VolunteerSection from './components/VolunteerSection';
import SmartMatch from './components/SmartMatch';
import AlertLog from './components/AlertLog';
import DonationModal from './components/DonationModal';
import { Need, Volunteer, Alert, AIAnalysisResult } from './types';
import { getNeeds, saveNeeds, getVolunteers, saveVolunteers, getAlertLog, saveAlertLog, isWithinTrichy } from './lib/utils';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function App() {
  const [needs, setNeeds] = useState<Need[]>([]);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [user, setUser] = useState<any>(null);
  const [currentVolunteer, setCurrentVolunteer] = useState<Volunteer | null>(null);
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [autofillData, setAutofillData] = useState<AIAnalysisResult | null>(null);
  const [selectedLat, setSelectedLat] = useState('');
  const [selectedLng, setSelectedLng] = useState('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // Initial Load
    const initialNeeds = getNeeds();
    const initialVols = getVolunteers();
    const initialAlerts = getAlertLog();

    if (initialNeeds.length === 0) {
      const dummyNeeds: Need[] = [
        { id: 1, title: "Emergency Water Supply", phoneNumber: "9876543210", category: "Food", urgency: "HIGH", volunteersNeeded: 5, volunteersMatched: 2, lat: 10.8005, lng: 78.7147, time: Date.now() - 100000 },
        { id: 2, title: "Medical Kit Distribution", phoneNumber: "9876543211", category: "Health", urgency: "HIGH", volunteersNeeded: 10, volunteersMatched: 4, lat: 10.7805, lng: 78.6947, time: Date.now() - 200000 }
      ];
      saveNeeds(dummyNeeds);
      setNeeds(dummyNeeds);
    } else {
      setNeeds(initialNeeds);
    }

    if (initialVols.length === 0) {
      const dummyVols: Volunteer[] = [
        { name: "Rahul S.", email: "rahul@example.com", skills: ["driving", "medical"], availability: "Weekends", id: "VOL-1024", lat: 10.8, lng: 78.72, timestamp: Date.now(), score: 85 }
      ];
      saveVolunteers(dummyVols);
      setVolunteers(dummyVols);
    } else {
      setVolunteers(initialVols);
    }

    setAlerts(initialAlerts);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(p => {
        setUserLocation({ lat: p.coords.latitude, lng: p.coords.longitude });
      });
    }
  }, []);

  const handleSignIn = () => {
    // Mock Google Sign In
    const mockUser = {
      displayName: 'Pratik Kumar',
      email: 'pratikkumar060207@gmail.com',
      photoURL: 'https://picsum.photos/seed/user-avatar/100/100',
      uid: 'mock-uid-123'
    };
    setUser(mockUser);
    
    // Check if user is volunteer
    const vol = volunteers.find(v => v.email === mockUser.email);
    if (vol) setCurrentVolunteer(vol);
  };

  const handleSignOut = () => {
    setUser(null);
    setCurrentVolunteer(null);
  };

  const handleAddNeed = (newNeedData: Omit<Need, 'id' | 'time' | 'volunteersMatched'>) => {
    const newNeed: Need = {
      ...newNeedData,
      id: Date.now(),
      time: Date.now(),
      volunteersMatched: 0
    };
    const updatedNeeds = [...needs, newNeed];
    setNeeds(updatedNeeds);
    saveNeeds(updatedNeeds);

    if (newNeed.urgency === 'HIGH') {
      const newAlert: Alert = {
         name: "Community Dispatch",
         need: newNeed.title,
         time: "Just now"
      };
      const updatedAlerts = [newAlert, ...alerts].slice(0, 10);
      setAlerts(updatedAlerts);
      saveAlertLog(updatedAlerts);
    }
  };

  const handleRegisterVolunteer = (data: Omit<Volunteer, 'id' | 'timestamp' | 'score' | 'email'>) => {
    const newVol: Volunteer = {
      ...data,
      id: "VOL-" + Math.floor(Math.random() * 9000 + 1000),
      timestamp: Date.now(),
      score: 0,
      email: user?.email || ""
    };
    const updatedVols = [...volunteers, newVol];
    setVolunteers(updatedVols);
    saveVolunteers(updatedVols);
    setCurrentVolunteer(newVol);
  };

  const handleNotify = (volName: string, needTitle: string) => {
    const newAlert: Alert = {
      name: volName,
      need: needTitle,
      time: "Just now"
    };
    const updatedAlerts = [newAlert, ...alerts].slice(0, 10);
    setAlerts(updatedAlerts);
    saveAlertLog(updatedAlerts);
  };

  const handleVolunteerForNeed = (id: number) => {
    const updatedNeeds = needs.map(n => n.id === id ? { ...n, volunteersMatched: n.volunteersMatched + 1 } : n);
    setNeeds(updatedNeeds);
    saveNeeds(updatedNeeds);
  };

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(p => {
        const l = p.coords.latitude;
        const g = p.coords.longitude;
        if (isWithinTrichy(l, g)) {
          setSelectedLat(l.toFixed(6));
          setSelectedLng(g.toFixed(6));
        } else {
          alert("Your location is outside the service area.");
        }
      });
    }
  };

  const chartData = {
    labels: ['Food', 'Health', 'Education', 'Shelter', 'Transport'],
    datasets: [{
      label: 'Active Needs',
      data: ['Food', 'Health', 'Education', 'Shelter', 'Transport'].map(cat => 
        needs.filter(n => n.category === cat).length
      ),
      backgroundColor: '#1A2E1A',
      borderRadius: 12
    }]
  };

  return (
    <div className="min-h-screen bg-brand-bg/10">
      <Navbar 
        user={user} 
        onSignIn={handleSignIn} 
        onSignOut={handleSignOut} 
        onOpenDonation={() => setIsDonationOpen(true)}
      />
      
      <main>
        <Hero />
        
        <section id="dashboard" className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6 text-brand-accent">About the Mission</h2>
            <div className="max-w-3xl mx-auto text-lg text-brand-accent/70 leading-relaxed space-y-4">
              <p>Help India Initiative bridges the gap between those in need and those willing to help. We leverage AI to categorize requests by urgency and category, ensuring critical resources reach people faster.</p>
              <p>By connecting volunteers with local needs, we build more resilient communities, one match at a time.</p>
            </div>
          </div>
        </section>

        <NeedMap 
          needs={needs} 
          userLocation={userLocation} 
          onSelectLocation={(lat, lng) => { setSelectedLat(lat.toFixed(6)); setSelectedLng(lng.toFixed(6)); }}
          onVolunteer={handleVolunteerForNeed}
        />

        <AIAnalyzer onAutoFill={setAutofillData} />

        <RequestForm 
          onSubmit={handleAddNeed}
          autofillData={autofillData}
          lat={selectedLat}
          lng={selectedLng}
          onUseCurrentLocation={handleUseCurrentLocation}
        />

        <VolunteerSection 
          user={user}
          volunteer={currentVolunteer}
          onRegister={handleRegisterVolunteer}
          onSignIn={handleSignIn}
        />

        <SmartMatch 
          needs={needs}
          volunteers={volunteers}
          onNotify={handleNotify}
        />

        <AlertLog alerts={alerts} />

        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12 text-brand-accent">Community Impact</h2>
            <div className="max-w-4xl mx-auto h-[400px]">
              <Bar 
                data={chartData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: { y: { beginAtZero: true, grid: { display: false } }, x: { grid: { display: false } } }
                }} 
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-accent py-12 text-white/50 text-xs text-center border-t border-white/5 uppercase tracking-[0.2em]">
          <div className="container mx-auto px-6">
             <p className="font-bold text-white mb-2">© 2026 HELP INDIA INTIATIVE</p>
             <p>Real-time community coordination and crisis response platform</p>
          </div>
      </footer>

      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />
    </div>
  );
}
