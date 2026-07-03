import { BookOpen, Stethoscope, Sun, Utensils } from 'lucide-react';

export const CATEGORIES = {
  meals: {
    label: 'Meals',
    icon: Utensils,
    text: 'text-olive-700',
    bg: 'bg-olive-50',
    chipBg: 'bg-olive-100',
    border: 'border-olive-100',
  },
  health: {
    label: 'Health',
    icon: Stethoscope,
    text: 'text-slate-700',
    bg: 'bg-slate-50',
    chipBg: 'bg-slate-100',
    border: 'border-slate-200',
  },
  education: {
    label: 'Education',
    icon: BookOpen,
    text: 'text-moss-700',
    bg: 'bg-moss-50',
    chipBg: 'bg-moss-100',
    border: 'border-moss-100',
  },
  general: {
    label: 'General',
    icon: Sun,
    text: 'text-clay-700',
    bg: 'bg-clay-50',
    chipBg: 'bg-clay-100',
    border: 'border-clay-100',
  },
};

export const CATEGORY_ORDER = ['meals', 'health', 'education', 'general'];
