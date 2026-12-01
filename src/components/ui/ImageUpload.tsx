"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";
import { uploadFile } from "@/lib/supabase/client";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  bucket?: "media" | "docs";
  folder?: string;
  accept?: string;
  label?: string;
  hint?: string;
  previewClassName?: string;
}

export function ImageUpload({
  value,
  onChange,
  bucket = "media",
  folder = "uploads",
  accept = "image/*",
  label = "Imagem",
  hint,
  previewClassName = "h-32 w-full object-cover object-top rounded-xl",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file) return;

    // 5 MB limit
    if (file.size > 5 * 1024 * 1024) {
      setError("Arquivo muito grande. Máximo: 5 MB.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const ext = file.name.split(".").pop();
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const url = await uploadFile(file, bucket, fileName);
      if (url) {
        onChange(url);
      } else {
        setError("Falha no upload. Verifique as configurações do Supabase Storage.");
      }
    } catch (e) {
      console.error(e);
      setError("Erro ao fazer upload do arquivo.");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const isImage = accept.includes("image");
  const isPdf = accept.includes("pdf") || accept.includes("application");

  return (
    <div className="space-y-2">
      <label className="block text-xs font-mono text-zinc-700 dark:text-zinc-300">
        {label}
      </label>

      {/* Preview */}
      {value && isImage && (
        <div className="relative group w-full">
          <img
            src={value}
            alt="Preview"
            className={previewClassName}
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-2 right-2 p-1 rounded-lg bg-zinc-900/70 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-600"
            title="Remover imagem"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {value && isPdf && (
        <div className="flex items-center gap-2 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="truncate flex-1">{value.split("/").pop()}</span>
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-rose-500 hover:text-rose-400 shrink-0"
            title="Remover arquivo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="relative flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-all cursor-pointer group"
      >
        {uploading ? (
          <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
        ) : (
          <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            {isImage ? <ImageIcon className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
          </div>
        )}
        <div className="text-center">
          <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            {uploading ? "Enviando..." : "Clique ou arraste o arquivo"}
          </p>
          {hint && (
            <p className="text-[11px] text-zinc-500 mt-0.5">{hint}</p>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
          disabled={uploading}
        />
      </div>

      {/* Manual URL fallback */}
      <div>
        <label className="block text-[11px] font-mono text-zinc-500 mb-1">
          Ou cole uma URL diretamente
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isImage ? "/images/projects/system.jpg" : "https://..."}
          className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-hidden focus:border-blue-500"
        />
      </div>

      {error && (
        <p className="text-xs text-rose-500">{error}</p>
      )}
    </div>
  );
}
