import { createClient } from "@supabase/supabase-js";
import { initialProfile, initialProjects, initialCertificates, initialSkills, initialSocialInitiatives, initialClippings, initialTestimonials } from "@/data/initialData";
import { Project, Certificate, Skill, SocialInitiative, ProfileSettings, ClippingItem, Testimonial } from "@/types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes("your-project-id")
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Storage Keys for Local Dynamic Fallback
const STORAGE_PROJECTS_KEY = "portfolio_projects_custom";
const STORAGE_CERTS_KEY = "portfolio_certs_custom";
const STORAGE_PROFILE_KEY = "portfolio_profile_custom";
const STORAGE_TESTIMONIALS_KEY = "portfolio_testimonials_custom";


function dispatchUpdate() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("portfolio_data_changed"));
  }
}

// Helper: Fetch Profile with fallback to local storage and seed
export async function getProfile(): Promise<ProfileSettings> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from("profile_settings").select("*").single();
      if (!error && data) return data as ProfileSettings;
    } catch {
      // fallback on error
    }
  }

  if (typeof window !== "undefined") {
    try {
      const local = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (local) {
        return JSON.parse(local) as ProfileSettings;
      }
    } catch (e) {
      console.error("Erro ao ler profile do localStorage:", e);
    }
  }

  return initialProfile;
}

// Helper: Update Profile Settings
export async function updateProfile(profile: ProfileSettings): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("profile_settings").upsert(profile);
    } catch (err) {
      console.error("Erro ao atualizar profile no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao salvar profile no localStorage:", e);
    }
  }
}

// Helper: Reset Profile Settings
export function resetProfileToDefault(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_PROFILE_KEY);
    dispatchUpdate();
  }
}

// Helper: Fetch Projects (Supabase -> LocalStorage -> initialData)
export async function getProjects(): Promise<Project[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as Project[];
    } catch {
      // fallback
    }
  }

  if (typeof window !== "undefined") {
    try {
      const local = localStorage.getItem(STORAGE_PROJECTS_KEY);
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Erro ao ler projetos do localStorage:", e);
    }
  }

  return initialProjects;
}

// Helper: Save new Project
export async function saveProject(project: Project): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("projects").insert([project]);
    } catch (err) {
      console.error("Erro ao salvar projeto no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getProjects();
      const updated = [project, ...current.filter(p => p.id !== project.id)];
      localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao salvar no localStorage:", e);
    }
  }
}

// Helper: Update existing Project
export async function updateProject(project: Project): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("projects").update(project).eq("id", project.id);
    } catch (err) {
      console.error("Erro ao atualizar projeto no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getProjects();
      const updated = current.map(p => p.id === project.id ? { ...p, ...project } : p);
      localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao atualizar no localStorage:", e);
    }
  }
}

// Helper: Delete Project
export async function deleteProject(id: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("projects").delete().eq("id", id);
    } catch (err) {
      console.error("Erro ao excluir projeto no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getProjects();
      const updated = current.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao excluir do localStorage:", e);
    }
  }
}

// Helper: Reset Projects to seed data
export function resetProjectsToDefault(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_PROJECTS_KEY);
    dispatchUpdate();
  }
}

// Helper: Fetch Certificates
export async function getCertificates(): Promise<Certificate[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as Certificate[];
    } catch {
      // fallback
    }
  }

  if (typeof window !== "undefined") {
    try {
      const local = localStorage.getItem(STORAGE_CERTS_KEY);
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Erro ao ler certificados do localStorage:", e);
    }
  }

  return initialCertificates;
}

// Helper: Save Certificate
export async function saveCertificate(cert: Certificate): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("certificates").insert([cert]);
    } catch (err) {
      console.error("Erro ao salvar certificado no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getCertificates();
      const updated = [cert, ...current.filter(c => c.id !== cert.id)];
      localStorage.setItem(STORAGE_CERTS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao salvar certificado no localStorage:", e);
    }
  }
}

// Helper: Update Certificate
export async function updateCertificate(cert: Certificate): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("certificates").update(cert).eq("id", cert.id);
    } catch (err) {
      console.error("Erro ao atualizar certificado no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getCertificates();
      const updated = current.map(c => c.id === cert.id ? { ...c, ...cert } : c);
      localStorage.setItem(STORAGE_CERTS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao atualizar certificado no localStorage:", e);
    }
  }
}

// Helper: Delete Certificate
export async function deleteCertificate(id: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("certificates").delete().eq("id", id);
    } catch (err) {
      console.error("Erro ao excluir certificado no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getCertificates();
      const updated = current.filter(c => c.id !== id);
      localStorage.setItem(STORAGE_CERTS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao excluir certificado do localStorage:", e);
    }
  }
}

// Helper: Reset Certificates to seed data
export function resetCertificatesToDefault(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_CERTS_KEY);
    dispatchUpdate();
  }
}

// Helper: Fetch Skills
export async function getSkills(): Promise<Skill[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as Skill[];
    } catch {
      // fallback
    }
  }
  return initialSkills;
}

// Helper: Save Skill
export async function saveSkill(skill: Skill): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("skills").insert([skill]);
    } catch (err) {
      console.error("Erro ao salvar skill no Supabase:", err);
    }
  }
}

// Helper: Update Skill
export async function updateSkill(skill: Skill): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("skills").update(skill).eq("id", skill.id);
    } catch (err) {
      console.error("Erro ao atualizar skill no Supabase:", err);
    }
  }
}

// Helper: Delete Skill
export async function deleteSkill(id: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("skills").delete().eq("id", id);
    } catch (err) {
      console.error("Erro ao excluir skill do Supabase:", err);
    }
  }
}

// Helper: Fetch Social Initiatives
export async function getSocialInitiatives(): Promise<SocialInitiative[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("social_initiatives")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as SocialInitiative[];
    } catch {
      // fallback
    }
  }
  return initialSocialInitiatives;
}

// Helper: Save Social Initiative
export async function saveSocialInitiative(item: SocialInitiative): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("social_initiatives").insert([item]);
    } catch (err) {
      console.error("Erro ao salvar iniciativa social no Supabase:", err);
    }
  }
}

// Helper: Update Social Initiative
export async function updateSocialInitiative(item: SocialInitiative): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("social_initiatives").update(item).eq("id", item.id);
    } catch (err) {
      console.error("Erro ao atualizar iniciativa social no Supabase:", err);
    }
  }
}

// Helper: Delete Social Initiative
export async function deleteSocialInitiative(id: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("social_initiatives").delete().eq("id", id);
    } catch (err) {
      console.error("Erro ao excluir iniciativa social do Supabase:", err);
    }
  }
}

// Helper: Fetch Clippings
export async function getClippings(): Promise<ClippingItem[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("clippings")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) return data as ClippingItem[];
    } catch {
      // fallback
    }
  }
  return initialClippings;
}

// Helper: Save Clipping
export async function saveClipping(item: ClippingItem): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("clippings").insert([item]);
    } catch (err) {
      console.error("Erro ao salvar clipping no Supabase:", err);
    }
  }
}

// Helper: Update Clipping
export async function updateClipping(item: ClippingItem): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("clippings").update(item).eq("id", item.id);
    } catch (err) {
      console.error("Erro ao atualizar clipping no Supabase:", err);
    }
  }
}

// Helper: Delete Clipping
export async function deleteClipping(id: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("clippings").delete().eq("id", id);
    } catch (err) {
      console.error("Erro ao excluir clipping do Supabase:", err);
    }
  }
}

// Helper: Get Contact Messages (admin only)
export async function getContactMessages() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data) return data;
    } catch (err) {
      console.error("Erro ao buscar mensagens de contato:", err);
    }
  }
  return [];
}

// Helper: Upload file to Supabase Storage
// bucket: "media" (images) | "docs" (PDFs)
// path: relative path inside the bucket, e.g. "certificates/foto.png"
// Returns the public URL of the uploaded file, or null on failure
export async function uploadFile(
  file: File,
  bucket: "media" | "docs",
  path: string
): Promise<string | null> {
  if (!supabase) {
    console.warn("Supabase não configurado — upload indisponível.");
    return null;
  }
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .upload(path, file, { upsert: true });
    if (error) {
      console.error("Erro no upload:", error.message);
      return null;
    }
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  } catch (err) {
    console.error("Erro inesperado no upload:", err);
    return null;
  }
}

// Helper: Fetch Approved Testimonials (Public)
export async function getTestimonials(): Promise<Testimonial[]> {
  const all = await getAllTestimonials();
  return all.filter((item) => item.is_approved);
}

// Helper: Fetch All Testimonials (Admin & Internal)
export async function getAllTestimonials(): Promise<Testimonial[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data && data.length > 0) return data as Testimonial[];
    } catch {
      // fallback
    }
  }

  if (typeof window !== "undefined") {
    try {
      const local = localStorage.getItem(STORAGE_TESTIMONIALS_KEY);
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) {
          const realItems = parsed.filter((item: Testimonial) => !["test-1", "test-2", "test-3"].includes(item.id));
          return realItems;
        }
      }
    } catch (e) {
      console.error("Erro ao ler depoimentos do localStorage:", e);
    }
  }

  return initialTestimonials;
}

// Helper: Submit / Save Testimonial
export async function submitTestimonial(item: Testimonial): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("testimonials").insert([item]);
    } catch (err) {
      console.error("Erro ao salvar depoimento no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getAllTestimonials();
      const updated = [item, ...current.filter((t) => t.id !== item.id)];
      localStorage.setItem(STORAGE_TESTIMONIALS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao salvar depoimento no localStorage:", e);
    }
  }
}

// Helper: Update Testimonial
export async function updateTestimonial(item: Testimonial): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("testimonials").update(item).eq("id", item.id);
    } catch (err) {
      console.error("Erro ao atualizar depoimento no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getAllTestimonials();
      const updated = current.map((t) => (t.id === item.id ? { ...t, ...item } : t));
      localStorage.setItem(STORAGE_TESTIMONIALS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao atualizar depoimento no localStorage:", e);
    }
  }
}

// Helper: Delete Testimonial
export async function deleteTestimonial(id: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from("testimonials").delete().eq("id", id);
    } catch (err) {
      console.error("Erro ao excluir depoimento no Supabase:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const current = await getAllTestimonials();
      const updated = current.filter((t) => t.id !== id);
      localStorage.setItem(STORAGE_TESTIMONIALS_KEY, JSON.stringify(updated));
      dispatchUpdate();
    } catch (e) {
      console.error("Erro ao excluir depoimento do localStorage:", e);
    }
  }
}

// Helper: Reset Testimonials to seed data
export function resetTestimonialsToDefault(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_TESTIMONIALS_KEY);
    dispatchUpdate();
  }
}

// ==========================================
// Admin Authentication Credentials Management
// ==========================================
const STORAGE_ADMIN_CREDENTIALS_KEY = "portfolio_admin_credentials";

export interface AdminCredentials {
  username: string;
  email: string;
  password: string;
}

export const defaultAdminCredentials: AdminCredentials = {
  username: process.env.NEXT_PUBLIC_ADMIN_USER || "leoisaac",
  email: process.env.NEXT_PUBLIC_ADMIN_EMAIL || "contato@leoisaac.com.br",
  password: process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "LeoIsaac@2026",
};

export function getAdminCredentials(): AdminCredentials {
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem(STORAGE_ADMIN_CREDENTIALS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.username && parsed.password) {
          return { ...defaultAdminCredentials, ...parsed };
        }
      }
    } catch (e) {
      console.error("Erro ao ler credenciais de admin:", e);
    }
  }
  return defaultAdminCredentials;
}

export function updateAdminCredentials(creds: AdminCredentials): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_ADMIN_CREDENTIALS_KEY, JSON.stringify(creds));
    dispatchUpdate();
  }
}

export function verifyAdminCredentials(identifier: string, passwordInput: string): boolean {
  const creds = getAdminCredentials();
  const normalizedInput = identifier.trim().toLowerCase();
  const matchesUser =
    normalizedInput === creds.username.trim().toLowerCase() ||
    normalizedInput === creds.email.trim().toLowerCase();

  return matchesUser && passwordInput === creds.password;
}


