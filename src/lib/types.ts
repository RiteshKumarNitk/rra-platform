import type { UserRole } from "@prisma/client";

// ──────────────────────────────────────────────
// Navigation Types
// ──────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

// ──────────────────────────────────────────────
// Authentication Types
// ──────────────────────────────────────────────

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  profileId?: string;
  profileType?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  role?: UserRole;
  fullName: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
  message?: string;
}

// ──────────────────────────────────────────────
// API Response Types
// ──────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ──────────────────────────────────────────────
// Dashboard Types
// ──────────────────────────────────────────────

export interface DashboardStats {
  totalPlayers: number;
  totalCoaches: number;
  totalMemberships: number;
  totalTournaments: number;
  pendingApprovals: number;
  revenue: number;
  donations: number;
  activeMembers: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    color?: string;
  }[];
}

// ──────────────────────────────────────────────
// SEO Types
// ──────────────────────────────────────────────

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

// ──────────────────────────────────────────────
// Form Types
// ──────────────────────────────────────────────

export interface SelectOption {
  label: string;
  value: string;
}

// ──────────────────────────────────────────────
// Notification Types
// ──────────────────────────────────────────────

export interface AppNotification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message?: string;
  duration?: number;
}

// ──────────────────────────────────────────────
// File Upload Types
// ──────────────────────────────────────────────

export interface FileUploadResponse {
  url: string;
  publicId: string;
  format: string;
  bytes: number;
}

// ──────────────────────────────────────────────
// Certificate Types
// ──────────────────────────────────────────────

export interface CertificateVerificationResult {
  valid: boolean;
  status: "VALID" | "EXPIRED" | "REVOKED";
  type: string;
  holderName: string;
  issueDate: string;
  expiryDate?: string;
  issuedBy: string;
}
