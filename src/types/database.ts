export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description?: string;
  technologies: string[];
  image_url?: string;
  github_url?: string;
  live_url?: string;
  category: "Data & IA" | "Full Stack" | "Frontend" | "Backend" | "Social / Inclusão";
  is_featured: boolean;
  display_order: number;
  created_at?: string;
  repo_name?: string;
  repo_type?: "public" | "enterprise" | "social";
  primary_language?: string;
  default_branch?: string;
  highlights?: string[];
  stars_count?: number;
  forks_count?: number;
  clipping_anchor?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issue_date?: string;
  hours?: number;
  credential_url?: string;
  image_url: string;
  category: "Data & IA" | "Desenvolvimento" | "Metodologias Ágeis" | "Cloud / DevOps" | "Banco de Dados" | "Inclusão Digital & Social" | "Outros";
  display_order: number;
  is_featured?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: "Data Science & IA" | "Frontend" | "Backend" | "Database" | "Agile / Gestão" | "DevOps / Infra";
  icon_name?: string;
  level?: string;
  display_order: number;
}

export interface SocialInitiative {
  id: string;
  title: string;
  role: string;
  period: string;
  impact_metric: string;
  description: string;
  image_url?: string;
  achievements: string[];
  display_order: number;
}

export interface ProfileSettings {
  id: string;
  full_name: string;
  headline: string;
  bio: string;
  avatar_url?: string;
  years_experience: number;
  people_impacted: string;
  cv_url: string;
  whatsapp: string;
  email: string;
  linkedin: string;
  github: string;
  instagram?: string;
  location: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  created_at: string;
}

export interface ClippingItem {
  id: string;
  title: string;
  source: string;
  date?: string;
  image_url: string;
  category: "Telecentros" | "Escola Digital" | "Inclusão Digital" | "Geral";
  display_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  relationship: "Liderança / Gestão" | "Colega de Equipe" | "Cliente / Parceiro" | "Comunidade / Acadêmico";
  message: string;
  rating?: number;
  linkedin_url?: string;
  avatar_url?: string;
  is_approved: boolean;
  is_featured?: boolean;
  created_at: string;
}

