
export interface Need {
  id: number;
  title: string;
  phoneNumber: string;
  category: string;
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
  volunteersNeeded: number;
  volunteersMatched: number;
  lat: number;
  lng: number;
  time: number;
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  skills: string[];
  availability: string;
  lat: number;
  lng: number;
  timestamp: number;
  score?: number;
}

export interface Alert {
  name: string;
  need: string;
  time: string;
}

export interface Notification {
  id: string;
  fromName: string;
  fromUid: string;
  toEmail: string;
  message: string;
  timestamp: number;
  read: boolean;
  type: string;
}

export interface AIAnalysisResult {
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
  category: string;
  volunteers_needed: number;
  priority_score: number;
  summary: string;
  suggested_skills: string[];
}
