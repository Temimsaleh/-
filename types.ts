
export type Language = 'ar' | 'fr';

export enum NewsStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  PUBLISHED = 'PUBLISHED'
}

export enum UserRole {
  JOURNALIST = 'JOURNALIST',
  EDITOR = 'EDITOR',
  PRODUCTION = 'PRODUCTION',
  ADMIN = 'ADMIN'
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  status: NewsStatus;
  lang: Language;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  active: boolean;
}
