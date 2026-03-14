import React, { createContext, useContext, useMemo, useReducer } from 'react';
import {
  Dermatologist,
  HormoneProfile,
  Product,
  RoutineItem,
  RoutineTimeOfDay,
  RoutineStepType,
  SkinLog,
  SkinLogMetrics,
  SkinProfile,
  SkinConcern,
  UserProfile,
} from '../models/types';

type AppTab = 'home' | 'routine' | 'analyze' | 'explore' | 'profile';

export interface AppState {
  activeTab: AppTab;
  user?: UserProfile;
  products: Product[];
  routine: RoutineItem[];
  skinLogs: SkinLog[];
  dermatologists: Dermatologist[];
}

type AppAction =
  | { type: 'SET_ACTIVE_TAB'; tab: AppTab }
  | { type: 'SET_PROFILE'; skinProfile: SkinProfile; concerns: SkinConcern[]; hormoneProfile?: HormoneProfile }
  | { type: 'ADD_PRODUCT'; product: Product }
  | { type: 'UPDATE_PRODUCT'; product: Product }
  | { type: 'ADD_ROUTINE_ITEM'; item: RoutineItem }
  | { type: 'REMOVE_ROUTINE_ITEM'; id: string }
  | { type: 'ADD_SKIN_LOG'; log: SkinLog };

const initialDermatologists: Dermatologist[] = [
  {
    id: 'derm-1',
    name: 'Dr. Amina Patel',
    location: 'New York, NY',
    telehealthAvailable: true,
    specialties: ['acne', 'skin of color', 'hormonal acne'],
    insuranceAccepted: ['Aetna', 'Blue Cross', 'Self-pay'],
    pricingRange: '$$',
    bookingLink: 'https://example.com/derm-1',
    contactPhone: '(555) 123-4567',
  },
  {
    id: 'derm-2',
    name: 'Dr. Luis Martinez',
    location: 'Austin, TX',
    telehealthAvailable: true,
    specialties: ['acne', 'rosacea', 'teledermatology'],
    insuranceAccepted: ['United', 'Cigna', 'Self-pay'],
    pricingRange: '$$',
    bookingLink: 'https://example.com/derm-2',
    contactPhone: '(555) 987-6543',
  },
  {
    id: 'derm-3',
    name: 'Dr. Sophia Chen',
    location: 'San Francisco, CA',
    telehealthAvailable: false,
    specialties: ['acne', 'hyperpigmentation', 'post-acne scarring'],
    insuranceAccepted: ['Kaiser', 'Self-pay'],
    pricingRange: '$$$',
  },
];

const initialState: AppState = {
  activeTab: 'home',
  user: undefined,
  products: [],
  routine: [],
  skinLogs: [],
  dermatologists: initialDermatologists,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.tab };
    case 'SET_PROFILE': {
      const now = new Date().toISOString();
      const user: UserProfile = {
        id: state.user?.id ?? 'user-1',
        createdAt: state.user?.createdAt ?? now,
        skinProfile: action.skinProfile,
        hormoneProfile: action.hormoneProfile,
        concerns: action.concerns,
      };
      return { ...state, user };
    }
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.product] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((p) => (p.id === action.product.id ? action.product : p)),
      };
    case 'ADD_ROUTINE_ITEM':
      return { ...state, routine: [...state.routine, action.item] };
    case 'REMOVE_ROUTINE_ITEM':
      return { ...state, routine: state.routine.filter((i) => i.id !== action.id) };
    case 'ADD_SKIN_LOG':
      return { ...state, skinLogs: [...state.skinLogs, action.log] };
    default:
      return state;
  }
}

interface AppStateContextValue extends AppState {
  setActiveTab: (tab: AppTab) => void;
  saveProfile: (args: {
    skinProfile: SkinProfile;
    concerns: SkinConcern[];
    hormoneProfile?: HormoneProfile;
  }) => void;
  addProductToLibrary: (args: {
    name: string;
    brand?: string;
    category: RoutineStepType;
    ingredientListRaw: string;
    isSponsored?: boolean;
  }) => Product;
  addProductToRoutine: (args: {
    productId: string;
    timeOfDay: RoutineTimeOfDay;
    stepType: RoutineStepType;
  }) => void;
  removeRoutineItem: (id: string) => void;
  addSkinLog: (metrics: SkinLogMetrics, notes?: string, cyclePhase?: SkinLog['cyclePhase']) => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const value = useMemo<AppStateContextValue>(
    () => ({
      ...state,
      setActiveTab: (tab) => dispatch({ type: 'SET_ACTIVE_TAB', tab }),
      saveProfile: ({ skinProfile, concerns, hormoneProfile }) =>
        dispatch({ type: 'SET_PROFILE', skinProfile, concerns, hormoneProfile }),
      addProductToLibrary: ({ name, brand, category, ingredientListRaw, isSponsored }) => {
        const id = `product-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const parsedIngredients = ingredientListRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const product: Product = {
          id,
          name,
          brand,
          category,
          ingredientListRaw,
          parsedIngredients,
          activeTags: [],
          isSponsored: Boolean(isSponsored),
          isEligibleForSponsorship: true,
        };
        dispatch({ type: 'ADD_PRODUCT', product });
        return product;
      },
      addProductToRoutine: ({ productId, timeOfDay, stepType }) => {
        const item: RoutineItem = {
          id: `routine-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          productId,
          timeOfDay,
          stepType,
          order: state.routine.filter(
            (r) => r.timeOfDay === timeOfDay && r.stepType === stepType
          ).length,
          frequency: 'daily',
        };
        dispatch({ type: 'ADD_ROUTINE_ITEM', item });
      },
      removeRoutineItem: (id: string) => dispatch({ type: 'REMOVE_ROUTINE_ITEM', id }),
      addSkinLog: (metrics, notes, cyclePhase) => {
        const log: SkinLog = {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          userId: state.user?.id ?? 'user-1',
          timestamp: new Date().toISOString(),
          metrics,
          notes,
          cyclePhase,
        };
        dispatch({ type: 'ADD_SKIN_LOG', log });
      },
    }),
    [state]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}

