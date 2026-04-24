import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Need } from '../types';
import { cn } from '../lib/utils';

// Fix Leaflet icon issue
const markerIconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const markerShadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIconUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

interface NeedMapProps {
  needs: Need[];
  userLocation: { lat: number; lng: number } | null;
  onSelectLocation: (lat: number, lng: number) => void;
  onVolunteer: (id: number) => void;
}

function MapEvents({ onSelectLocation }: { onSelectLocation: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onSelectLocation(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function ChangeView({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function NeedMap({ needs, userLocation, onSelectLocation, onVolunteer }: NeedMapProps) {
  const defaultCenter: [number, number] = [10.7905, 78.7047]; // Trichy
  const [mapCenter, setMapCenter] = useState<[number, number]>(defaultCenter);
  const [zoom, setZoom] = useState(13);

  useEffect(() => {
    if (userLocation) {
      setMapCenter([userLocation.lat, userLocation.lng]);
    }
  }, [userLocation]);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'HIGH': return '#d9534f';
      case 'MEDIUM': return '#f0ad4e';
      default: return '#5cb85c';
    }
  };

  const createCustomIcon = (urgency: string) => {
    return L.divIcon({
      html: `
        <div class="relative w-4 h-4 rounded-full border-2 border-white shadow-md transition-transform scale-125" style="background-color: ${getUrgencyColor(urgency)}">
          <div class="absolute inset-0 rounded-full animate-ping opacity-40" style="background-color: ${getUrgencyColor(urgency)}"></div>
        </div>
      `,
      className: '',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  };

  return (
    <section id="live-map" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4 text-brand-accent">Live Needs Map</h2>
        <p className="text-center text-brand-accent/60 mb-12 max-w-2xl mx-auto">
          Explore local community needs in real-time. Use the map to find nearby requests or pin a new need directly.
        </p>

        <div className="relative group">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] flex gap-3">
             <button 
              onClick={() => userLocation && setMapCenter([userLocation.lat, userLocation.lng])}
              className="bg-white px-4 py-2 rounded-full shadow-lg border border-brand-accent/10 text-xs font-bold text-brand-accent hover:bg-brand-bg transition-colors"
             >
               Find My Location
             </button>
             <button 
              onClick={() => setMapCenter(defaultCenter)}
              className="bg-white px-4 py-2 rounded-full shadow-lg border border-brand-accent/10 text-xs font-bold text-brand-accent hover:bg-brand-bg transition-colors"
             >
               Reset View
             </button>
          </div>

          <div className="w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-brand-accent/5">
            <MapContainer 
              center={mapCenter} 
              zoom={zoom} 
              className="w-full h-full"
              zoomControl={false}
            >
              <ChangeView center={mapCenter} zoom={zoom} />
              <MapEvents onSelectLocation={onSelectLocation} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {needs.map((need) => (
                <Marker 
                  key={need.id} 
                  position={[need.lat, need.lng]}
                  icon={createCustomIcon(need.urgency)}
                >
                  <Popup>
                    <div className="p-1 min-w-[200px] font-sans">
                      <h4 className="font-bold text-lg text-brand-accent m-0 leading-tight">{need.title}</h4>
                      <div className="flex items-center gap-2 mt-1 mb-3">
                         <span className={cn(
                           "text-[10px] font-bold px-2 py-0.5 rounded-full text-white",
                           need.urgency === 'HIGH' ? 'bg-priority-high' : 
                           need.urgency === 'MEDIUM' ? 'bg-priority-medium' : 'bg-success'
                         )}>
                           {need.urgency}
                         </span>
                         <span className="text-[10px] bg-brand-bg px-2 py-0.5 rounded-full font-bold text-brand-accent">
                           {need.category}
                         </span>
                      </div>
                      
                      <p className="text-xs text-brand-accent/70 mb-4 font-medium italic">
                        {need.volunteersMatched} / {need.volunteersNeeded} volunteers joined
                      </p>

                      <button 
                        onClick={() => onVolunteer(need.id)}
                        className="w-full bg-brand-accent text-white py-2 rounded-lg text-xs font-bold shadow-lg hover:opacity-90 transition-opacity"
                      >
                        Volunteer Now
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {userLocation && (
                <Marker 
                  position={[userLocation.lat, userLocation.lng]}
                  zIndexOffset={1000}
                >
                  <Popup>Your current location</Popup>
                </Marker>
              )}
            </MapContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
