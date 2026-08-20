import { createClient } from '@/lib/supabase/client';
import { AdminMediaAsset } from '@/types/admin';

export const MEDIA_BUCKET_NAME = 'elan-media';

// Maximum upload file size: 50MB
export const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024;

export const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'video/mp4',
  'video/webm',
];

export interface UploadMediaOptions {
  title?: string;
  alt?: string;
  caption?: string;
  folder?: string;
}

export interface MediaListResult {
  assets: AdminMediaAsset[];
  count: number;
}

/**
 * Uploads a file to Supabase Storage and records metadata in the media_assets table.
 */
export async function uploadMedia(
  file: File,
  options: UploadMediaOptions = {}
): Promise<{ success: boolean; asset?: AdminMediaAsset; error?: string }> {
  const supabase = createClient();

  // 1. File Validation
  if (!file) {
    return { success: false, error: 'No file provided.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      success: false,
      error: `File size exceeds the 50MB limit (${(file.size / (1024 * 1024)).toFixed(1)}MB).`,
    };
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return {
      success: false,
      error: `Unsupported file format (${file.type}). Allowed formats: JPEG, PNG, WebP, GIF, AVIF, MP4, WebM.`,
    };
  }

  try {
    // 2. Generate unique storage path
    const timestamp = Date.now();
    const cleanFileName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.]/g, '-')
      .replace(/-+/g, '-');
    const folder = options.folder ? `${options.folder.replace(/^\/|\/$/g, '')}/` : '';
    const storagePath = `${folder}${timestamp}-${cleanFileName}`;

    // 3. Upload to Supabase Storage
    const { error: storageError } = await supabase.storage
      .from(MEDIA_BUCKET_NAME)
      .upload(storagePath, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type,
      });

    if (storageError) {
      return { success: false, error: storageError.message };
    }

    // 4. Retrieve Public URL
    const { data: urlData } = supabase.storage
      .from(MEDIA_BUCKET_NAME)
      .getPublicUrl(storagePath);

    const publicUrl = urlData.publicUrl;

    // 5. Compute image dimensions if image file
    let dimensions: { width: number; height: number } | undefined;
    if (file.type.startsWith('image/') && typeof window !== 'undefined') {
      try {
        dimensions = await getImageDimensions(file);
      } catch {
        // Non-fatal if dimensions cannot be calculated
      }
    }

    // 6. Insert record in media_assets table
    const { data: assetData, error: dbError } = await supabase
      .from('media_assets')
      .insert([
        {
          title: options.title || file.name.replace(/\.[^/.]+$/, ''),
          filename: file.name,
          url: publicUrl,
          mime_type: file.type,
          size_bytes: file.size,
          width: dimensions?.width || null,
          height: dimensions?.height || null,
          alt: options.alt || options.title || file.name,
          caption: options.caption || null,
          created_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (dbError) {
      // Database record insertion failed, return public URL with warning
      return {
        success: true,
        asset: {
          id: storagePath,
          title: options.title || file.name,
          filename: file.name,
          url: publicUrl,
          mimeType: file.type,
          sizeBytes: file.size,
          dimensions,
          altText: options.alt,
          createdAt: new Date().toISOString(),
        },
      };
    }

    const createdAsset: AdminMediaAsset = {
      id: assetData.id,
      title: assetData.title,
      filename: assetData.filename,
      url: assetData.url,
      mimeType: assetData.mime_type,
      sizeBytes: assetData.size_bytes,
      dimensions:
        assetData.width && assetData.height
          ? { width: assetData.width, height: assetData.height }
          : undefined,
      altText: assetData.alt,
      caption: assetData.caption,
      createdAt: assetData.created_at,
    };

    return { success: true, asset: createdAsset };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown storage upload error.';
    return { success: false, error: message };
  }
}

/**
 * Deletes a media asset from Supabase Storage and removes its database record.
 */
export async function deleteMedia(
  assetId: string,
  publicUrl?: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = createClient();

  try {
    // 1. Determine storage path from URL or query database
    let storagePath: string | null = null;
    let urlToDelete = publicUrl;

    if (!urlToDelete) {
      const { data: asset } = await supabase
        .from('media_assets')
        .select('url')
        .eq('id', assetId)
        .single();
      if (asset?.url) {
        urlToDelete = asset.url;
      }
    }

    if (urlToDelete) {
      // Extract file path from Supabase storage URL: .../elan-media/<path>
      const match = urlToDelete.match(/elan-media\/(.+)$/);
      if (match && match[1]) {
        storagePath = decodeURIComponent(match[1]);
      }
    }

    // 2. Remove from Storage bucket if path is resolved
    if (storagePath) {
      await supabase.storage.from(MEDIA_BUCKET_NAME).remove([storagePath]);
    }

    // 3. Remove from database
    const { error: dbError } = await supabase
      .from('media_assets')
      .delete()
      .eq('id', assetId);

    if (dbError) {
      return { success: false, error: dbError.message };
    }

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete media asset.';
    return { success: false, error: message };
  }
}

/**
 * Lists media assets from media_assets table or storage bucket.
 */
export async function listMedia(): Promise<MediaListResult> {
  const supabase = createClient();

  try {
    const { data, count, error } = await supabase
      .from('media_assets')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false });

    if (error || !data) {
      return { assets: [], count: 0 };
    }

    const assets: AdminMediaAsset[] = data.map((item) => ({
      id: item.id,
      title: item.title,
      filename: item.filename,
      url: item.url,
      mimeType: item.mime_type,
      sizeBytes: item.size_bytes,
      dimensions:
        item.width && item.height
          ? { width: item.width, height: item.height }
          : undefined,
      altText: item.alt,
      caption: item.caption,
      createdAt: item.created_at,
    }));

    return { assets, count: count || assets.length };
  } catch {
    return { assets: [], count: 0 };
  }
}

/**
 * Helper to compute image dimensions in the browser.
 */
function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => {
      reject(new Error('Failed to load image for dimension measurement.'));
    };
    img.src = URL.createObjectURL(file);
  });
}
