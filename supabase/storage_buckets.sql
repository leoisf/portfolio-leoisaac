-- ============================================================
-- CRIAR BUCKETS DE STORAGE NO SUPABASE
-- Execute no SQL Editor do Supabase
-- ============================================================

-- Bucket para imagens (projetos, certificados, perfil)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'media',
  'media',
  true,
  5242880,  -- 5 MB
  ARRAY['image/png','image/jpeg','image/jpg','image/webp','image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Bucket para documentos (currículos PDF)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'docs',
  'docs',
  true,
  5242880,  -- 5 MB
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO NOTHING;

-- Políticas de acesso público para leitura
CREATE POLICY "Public read media" ON storage.objects
  FOR SELECT USING (bucket_id = 'media');

CREATE POLICY "Public read docs" ON storage.objects
  FOR SELECT USING (bucket_id = 'docs');

-- Políticas de escrita pública (para o admin panel sem Supabase Auth)
CREATE POLICY "Public insert media" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'media');

CREATE POLICY "Public update media" ON storage.objects
  FOR UPDATE USING (bucket_id = 'media');

CREATE POLICY "Public delete media" ON storage.objects
  FOR DELETE USING (bucket_id = 'media');

CREATE POLICY "Public insert docs" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'docs');

CREATE POLICY "Public update docs" ON storage.objects
  FOR UPDATE USING (bucket_id = 'docs');

CREATE POLICY "Public delete docs" ON storage.objects
  FOR DELETE USING (bucket_id = 'docs');

-- ============================================================
-- MIGRAÇÃO: adiciona avatar_url na tabela testimonials
-- Execute no SQL Editor do Supabase
-- ============================================================
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS avatar_url text;
