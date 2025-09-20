import type { ReactNode } from 'react';
import type { Chat } from '@google/genai';

export enum UserType {
  Patient = 'patient',
  Doctor = 'doctor',
}

export interface AppContextType {
  userType: UserType | null;
  logout: () => void;
}

export interface ScreenProps {
  title: string;
  children: ReactNode;
  showBackButton?: boolean;
  onBack?: () => void;
  headerRight?: ReactNode;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai' | 'doctor';
  avatar: string;
  timestamp: number;
  imageUrl?: string;
}

export interface ChatResponse {
  text: string;
  action?: 'none' | 'suggestDoctor' | 'suggestPharmacy' | 'navigateToFindDoctor' | 'navigateToPharmacy';
  followUpQuestions?: string[];
}

export interface GeminiService {
    startChat: () => void;
    sendMessage: (message: string) => Promise<ChatResponse>;
}

export interface Medication {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  dosage: string;
  sideEffects: string[];
  precautions: string;
}

export interface Doctor {
    id: number;
    name: string;
    specialty: string;
    rating: number;
    reviews: number;
    avatar: string;
    availability: 'Available' | 'On Leave';
}

export interface CartItem {
    medication: Medication;
    quantity: number;
}

export interface CartContextType {
    cart: CartItem[];
    addToCart: (medication: Medication) => void;
    removeFromCart: (medicationId: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
}

export interface SubscriptionPlan {
    id: string;
    name: string;
    price: string;
    features: string[];
    isPopular?: boolean;
}

export interface Reminder {
    id: string;
    description: string;
    time: string;
}