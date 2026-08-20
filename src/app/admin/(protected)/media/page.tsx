'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { uploadMedia, deleteMedia, listMedia } from '@/lib/services/mediaService';
import { AdminMediaAsset } from '@/types/admin';
import { Icon } from '@/components/ui/Icon';

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<AdminMediaAsset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Selected asset for modal view
  const [selectedAsset, setSelectedAsset] = useState<AdminMediaAsset | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Drag and drop state
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadAssets = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const result = await listMedia();
      setAssets(result.assets);
    } catch {
      setErrorMessage('Failed to load media assets.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  // Handle file upload
  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const result = await uploadMedia(file);

    if (!result.success || !result.asset) {
      setErrorMessage(result.error || 'Failed to upload media.');
      setIsUploading(false);
      return;
    }

    setSuccessMessage(`Successfully uploaded "${file.name}" to elan-media bucket.`);
    setAssets((prev) => [result.asset!, ...prev]);
    setIsUploading(false);
  };

  // Handle file input change
  const onFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  // Handle Drag & Drop
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Delete Media
  const handleDeleteAsset = async (asset: AdminMediaAsset) => {
    if (!window.confirm(`Permanently delete "${asset.filename}" from Supabase Storage?`)) {
      return;
    }

    setIsDeleting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const result = await deleteMedia(asset.id, asset.url);

    if (!result.success) {
      setErrorMessage(result.error || 'Failed to delete asset.');
      setIsDeleting(false);
      return;
    }

    setSuccessMessage(`Deleted asset: "${asset.filename}"`);
    setAssets((prev) => prev.filter((a) => a.id !== asset.id));
    setSelectedAsset(null);
    setIsDeleting(false);
  };

  // Copy URL to Clipboard
  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Fallback
    }
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            STORAGE BUCKET: ELAN-MEDIA
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3EFE6]">
            Media Library
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Upload and manage high-resolution architectural captures, production photos, and CDN media assets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileSelected}
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif,video/mp4,video/webm"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
          >
            <Icon name="Upload" size={14} />
            <span>{isUploading ? 'UPLOADING...' : 'UPLOAD ASSET'}</span>
          </button>
        </div>
      </div>

      {/* Alerts */}
      {errorMessage && (
        <div className="p-3.5 bg-red-950/40 border border-red-500/30 rounded-[2px] text-red-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="Info" size={16} className="text-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-red-300 hover:text-white">
            <Icon name="X" size={14} />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 bg-emerald-950/40 border border-emerald-500/30 rounded-[2px] text-emerald-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="Check" size={16} className="text-emerald-400 shrink-0" />
            <span>{successMessage}</span>
          </div>
          <button onClick={() => setSuccessMessage(null)} className="text-emerald-300 hover:text-white">
            <Icon name="X" size={14} />
          </button>
        </div>
      )}

      {/* 2. DRAG & DROP UPLOAD ZONE */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`bg-[#0D1217] border border-dashed rounded-[3px] p-8 text-center transition-colors cursor-pointer ${
          isDragOver
            ? 'border-[#B69A72] bg-[#151D24]'
            : 'border-white/[0.15] hover:border-white/[0.3]'
        }`}
      >
        <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center mx-auto mb-3 text-[#B69A72]">
          <Icon name={isUploading ? 'Upload' : 'Folder'} size={18} />
        </div>
        <h3 className="font-serif text-base font-light text-[#F3EFE6] mb-1">
          {isUploading ? 'Uploading to elan-media Storage...' : 'Drop files here or click to upload'}
        </h3>
        <p className="font-sans text-xs text-[#F3EFE6]/50 max-w-sm mx-auto font-light mb-2">
          Direct CDN upload linked with the media_assets database.
        </p>
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72]">
          MAX 50MB · JPEG, PNG, WEBP, GIF, AVIF, MP4
        </span>
      </div>

      {/* 3. MEDIA ASSETS GRID */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] font-semibold">
            UPLOADED ASSETS ({assets.length})
          </span>
        </div>

        {isLoading ? (
          <div className="p-12 text-center font-mono text-xs text-[#B69A72]">
            FETCHING MEDIA ASSETS...
          </div>
        ) : assets.length === 0 ? (
          <div className="p-12 bg-[#0D1217] border border-white/[0.08] rounded-[3px] text-center text-xs text-[#F3EFE6]/50 font-light">
            No media assets found in the storage bucket. Upload files above to initialize your library.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {assets.map((asset) => {
              const isImage = asset.mimeType.startsWith('image/');

              return (
                <div
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className="group bg-[#0D1217] border border-white/[0.08] hover:border-[#B69A72]/50 rounded-[3px] overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative aspect-square bg-black/40 overflow-hidden">
                    {isImage ? (
                      <Image
                        src={asset.url}
                        alt={asset.altText || asset.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 20vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#B69A72]">
                        <Icon name="Folder" size={32} />
                      </div>
                    )}
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-xs font-mono text-[8px] uppercase tracking-wider bg-black/80 text-white/80 backdrop-blur-xs">
                      {formatFileSize(asset.sizeBytes)}
                    </span>
                  </div>

                  <div className="p-2.5">
                    <div className="font-serif text-xs text-[#F3EFE6] truncate" title={asset.filename}>
                      {asset.title || asset.filename}
                    </div>
                    <div className="font-mono text-[9px] text-[#F3EFE6]/40 truncate">
                      {asset.mimeType}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. ASSET PREVIEW & INSPECTOR MODAL */}
      {selectedAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#0F1419] border border-white/[0.1] rounded-[3px] max-w-2xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            {/* Modal Header */}
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block">
                  ASSET DETAILS
                </span>
                <h3 className="font-serif text-lg font-light text-[#F3EFE6] truncate max-w-md">
                  {selectedAsset.filename}
                </h3>
              </div>
              <button
                onClick={() => setSelectedAsset(null)}
                className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 cursor-pointer"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4">
              {/* Media Preview */}
              <div className="relative w-full h-64 sm:h-80 bg-black/50 rounded-[2px] overflow-hidden border border-white/[0.08] flex items-center justify-center">
                {selectedAsset.mimeType.startsWith('image/') ? (
                  <Image
                    src={selectedAsset.url}
                    alt={selectedAsset.altText || selectedAsset.filename}
                    fill
                    className="object-contain"
                  />
                ) : (
                  <video
                    src={selectedAsset.url}
                    controls
                    className="max-h-full max-w-full"
                  />
                )}
              </div>

              {/* Metadata Fields */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    FILE SIZE
                  </span>
                  <span className="font-mono text-xs text-[#F3EFE6]">
                    {formatFileSize(selectedAsset.sizeBytes)}
                  </span>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    MIME TYPE
                  </span>
                  <span className="font-mono text-xs text-[#F3EFE6]">
                    {selectedAsset.mimeType}
                  </span>
                </div>

                {selectedAsset.dimensions && (
                  <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                      DIMENSIONS
                    </span>
                    <span className="font-mono text-xs text-[#F3EFE6]">
                      {selectedAsset.dimensions.width} × {selectedAsset.dimensions.height} px
                    </span>
                  </div>
                )}

                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    UPLOADED AT
                  </span>
                  <span className="font-mono text-xs text-[#F3EFE6]">
                    {new Date(selectedAsset.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Public CDN URL & Copy */}
              <div>
                <label className="block font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                  PUBLIC CDN URL
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={selectedAsset.url}
                    className="flex-1 bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3 py-2 text-xs font-mono text-[#B69A72] select-all"
                  />
                  <button
                    onClick={() => handleCopyUrl(selectedAsset.url)}
                    className="px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-[#B69A72] text-[#F3EFE6] hover:text-[#080B0E] border border-white/[0.1] font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                  >
                    {copiedUrl ? 'COPIED!' : 'COPY URL'}
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-white/[0.08] flex items-center justify-between">
              <button
                onClick={() => handleDeleteAsset(selectedAsset)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-[2px] bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-500/30 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? 'DELETING...' : 'DELETE ASSET'}
              </button>

              <button
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-2 text-xs font-mono uppercase text-[#F3EFE6]/60 hover:text-[#F3EFE6] cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
