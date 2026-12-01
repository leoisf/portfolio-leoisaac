"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon, Loader2, Crop } from "lucide-react";
import { uploadFile } from "@/lib/supabase/client";
import { ImageCropper } from "@/components/ui/ImageCropper";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  bucket?: "media" | "docs";
  folder?: string;
  accept?: string;
  label?: string;
  hint?: string;
  previewClassName?: string;
  enableCrop?: boolean;
  cropShape?: "circle" | "square";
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
  enableCrop = false,
  cropShape = "square",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  const isImage = accept.includes("image");
  const isPdf = accept.includes("pdf") || accept.includes("application");

  // Upload a Blob/File to Supabase and call onChange with the public URL
  const uploadBlob = async (blob: Blob, ext = "webp") => {
    setUploading(true);
    setError("");
    try {
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const file = new File([blob], fileName, { type: blob.type });
      const url = await uploadFile(file, bucket, fileName);
      if (url) {
        onChange(url);
        setUrlInput(url);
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

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      setError("Arquivo muito grande. Máximo: 5 MB.");
      return;
    }
    setError("");

    if (enableCrop && isImage) {
      // Open cropper with a local data URL
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) setCropSrc(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      uploadBlob(file, file.name.split(".").pop() || "jpg");
    }
  };

  const handleCropConfirm = async (blob: Blob) => {
    setCropSrc(null);
    await uploadBlob(blob, "webp");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleUrlBlur = () => {
    if (urlInput.trim() && urlInput !== value) {
      if (enableCrop && isImage) {
        // Open cropper with the remote URL
        setCropSrc(urlInput.trim());
      } else {
        onChange(urlInput.trim());
      }
    }
  };

  const handleClear = () => {
    onChange("");
    setUrlInput("");
  };

  return (
    <>
      {/* Cropper modal */}
      {cropSrc && (
        <ImageCropper
          src={cropSrc}
          shape={cropShape}
          onConfirm={handleCropConfirm}
          onCancel={() => setCropSrc(null)}
        />
      )}

      <div className="space-y-2">
        <label className="block text-xs font-mono text-zinc-700 dark:text-zinc-300">
          {label}
        </label>

        {/* Preview — image */}
        {value && isImage && (
          <div className="relative group w-full flex justify-center">
            <img
              src={value}
              alt="Preview"
              className={previewClassName}
            />
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {enableCrop && (
                <button
                  type="button"
                  onClick={() => setCropSrc(value)}
                  className="p-1 rounded-lg bg-zinc-900/70 text-white hover:bg-blue-600"
                  title="Reajustar foto"
                >
                  <Crop className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={handleClear}
                className="p-1 rounded-lg bg-zinc-900/70 text-white hover:bg-rose-600"
                title="Remover imagem"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Preview — PDF */}
        {value && isPdf && (
          <div className="flex items-center gap-2 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
            <span className="truncate flex-1">{value.split("/").pop()}</span>
            <button
              type="button"
              onClick={handleClear}
              className="text-rose-500 hover:text-rose-400 shrink-0"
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
              {uploading ? "Enviando…" : "Clique ou arraste o arquivo"}
            </p>
            {hint && <p className="text-[11px] text-zinc-500 mt-0.5">{hint}</p>}
            {enableCrop && isImage && !uploading && (
              <p className="text-[11px] text-blue-500 mt-0.5">Editor de recorte abrirá após seleção</p>
            )}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleInputChange}
            className="hidden"
            disabled={uploading}
          />
        </div>

        {/* Manual URL input */}
        <div>
          <label className="block text-[11px] font-mono text-zinc-500 mb-1">
            Ou cole uma URL diretamente
          </label>
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onBlur={handleUrlBlur}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleUrlBlur(); } }}
            placeholder={isImage ? "/images/projects/system.jpg" : "https://…"}
            className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-hidden focus:border-blue-500"
          />
          {enableCrop && isImage && urlInput && urlInput !== value && (
            <p className="text-[11px] text-zinc-400 mt-1">Pressione Enter ou clique fora para abrir o editor</p>
          )}
        </div>

        {error && <p className="text-xs text-rose-500">{error}</p>}
      </div>
    </>
  );
}
