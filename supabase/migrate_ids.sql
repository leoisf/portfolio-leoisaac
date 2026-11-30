-- ============================================================
-- MIGRAÇÃO: Corrige tipos de ID e adiciona colunas faltantes
-- Execute no SQL Editor do Supabase ANTES do seed.sql
-- ============================================================

-- Dropar as tabelas com uuid e recriar com text id
-- (seguro pois ainda estão vazias)

DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS certificates CASCADE;
DROP TABLE IF EXISTS skills CASCADE;
DROP TABLE IF EXISTS social_initiatives CASCADE;
DROP TABLE IF EXISTS clippings CASCADE;

-- Recriar projects com id text e colunas completas
CREATE TABLE projects (
  id text PRIMARY KEY,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  short_description text NOT NULL,
  full_description text,
  technologies text[] NOT NULL DEFAULT '{}',
  image_url text,
  github_url text,
  live_url text,
  category text DEFAULT 'Full Stack',
  is_featured boolean DEFAULT false,
  display_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  repo_name text,
  repo_type text,
  primary_language text,
  default_branch text,
  highlights text[] DEFAULT '{}',
  clipping_anchor text,
  stars_count int DEFAULT 0,
  forks_count int DEFAULT 0
);

-- Recriar certificates com id text
CREATE TABLE certificates (
  id text PRIMARY KEY,
  title text NOT NULL,
  issuer text NOT NULL,
  issue_date text,
  hours int,
  credential_url text,
  image_url text NOT NULL,
  category text DEFAULT 'Desenvolvimento',
  is_featured boolean DEFAULT false,
  display_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Recriar skills com id text e coluna level
CREATE TABLE skills (
  id text PRIMARY KEY,
  name text NOT NULL,
  category text NOT NULL,
  icon_name text,
  level text,
  display_order int DEFAULT 0
);

-- Recriar social_initiatives com id text
CREATE TABLE social_initiatives (
  id text PRIMARY KEY,
  title text NOT NULL,
  role text NOT NULL,
  period text NOT NULL,
  impact_metric text,
  description text NOT NULL,
  image_url text,
  achievements text[] NOT NULL DEFAULT '{}',
  display_order int DEFAULT 0
);

-- Recriar clippings com id text
CREATE TABLE clippings (
  id text PRIMARY KEY,
  title text NOT NULL,
  source text NOT NULL,
  date text,
  image_url text NOT NULL,
  category text DEFAULT 'Telecentros',
  display_order int DEFAULT 0
);

-- Habilitar RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_initiatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE clippings ENABLE ROW LEVEL SECURITY;

-- Recriar políticas
CREATE POLICY "Permitir leitura pública em projetos" ON projects FOR SELECT USING (true);
CREATE POLICY "Admin edita projetos" ON projects FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Permitir leitura pública em certificados" ON certificates FOR SELECT USING (true);
CREATE POLICY "Admin edita certificados" ON certificates FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Permitir leitura pública em skills" ON skills FOR SELECT USING (true);
CREATE POLICY "Admin edita skills" ON skills FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Permitir leitura pública em iniciativas sociais" ON social_initiatives FOR SELECT USING (true);
CREATE POLICY "Admin edita iniciativas sociais" ON social_initiatives FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Permitir leitura pública em clippings" ON clippings FOR SELECT USING (true);
CREATE POLICY "Admin edita clippings" ON clippings FOR ALL USING (true) WITH CHECK (true);
