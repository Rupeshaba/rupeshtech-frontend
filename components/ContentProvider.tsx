'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { CategoryDef, SiteConfig, ToolMeta } from '@/lib/types';

export interface SearchSuggestion {
  title: string;
  titleHi?: string;
  href: string;
  meta: string;
  keywords: string;
}

export interface ClientContent {
  site: SiteConfig;
  categories: CategoryDef[];
  tools: ToolMeta[];
  searchIndex: SearchSuggestion[];
}

const ContentContext = createContext<ClientContent | null>(null);

export function ContentProvider({ value, children }: { value: ClientContent; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): ClientContent {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}
