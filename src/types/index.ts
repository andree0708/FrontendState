export interface PlatformStatus {
  platform: string;
  status: string;
  externalId?: string;
  errorMessage?: string;
}

export interface Post {
  id: string;
  content: string;
  title: string;
  platforms: string[];
  state: string;
  scheduledAt?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  platformStatuses: PlatformStatus[];
  errorMessage?: string;
  availableActions: string[];
}

export type StateType = 
  | 'DRAFT'
  | 'PENDING_PUBLISH'
  | 'SCHEDULED'
  | 'PUBLISHING'
  | 'PUBLISHED'
  | 'FAILED'
  | 'ARCHIVED';

export interface CreatePostResponse {
  id: string;
  content: string;
  title: string;
  platforms: string[];
  state: string;
  scheduledAt?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  platformStatuses: PlatformStatus[];
  errorMessage?: string;
  availableActions: string[];
}

export const PLATFORMS = ['Instagram', 'Twitter', 'LinkedIn'] as const;

export type PlatformName = typeof PLATFORMS[number];

export const STATE_LABELS: Record<StateType, string> = {
  DRAFT: 'Borrador',
  PENDING_PUBLISH: 'Pendiente',
  SCHEDULED: 'Programado',
  PUBLISHING: 'Publicando',
  PUBLISHED: 'Publicado',
  FAILED: 'Fallido',
  ARCHIVED: 'Archivado'
};

export const STATE_COLORS: Record<StateType, string> = {
  DRAFT: '#6b7280',
  PENDING_PUBLISH: '#f59e0b',
  SCHEDULED: '#8b5cf6',
  PUBLISHING: '#3b82f6',
  PUBLISHED: '#10b981',
  FAILED: '#ef4444',
  ARCHIVED: '#9ca3af'
};