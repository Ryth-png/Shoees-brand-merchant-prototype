import fs from 'fs';
import path from 'path';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

// Pastikan folder public/uploads selalu ada
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

export interface SaveFileResult {
  success: boolean;
  filePath?: string;
  error?: string;
}

/**
 * Menyimpan file Buffer ke folder lokal public/uploads/
 * @param buffer Buffer isi file
 * @param originalName Nama asli file dari client
 * @param allowedMimes Daftar tipe MIME yang diizinkan (default: jpg, png, webp)
 * @param maxSizeBytes Batas ukuran maksimum dalam bytes (default: 5MB)
 */
export async function saveFile(
  buffer: Buffer,
  originalName: string,
  allowedMimes: string[] = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'],
  maxSizeBytes: number = 5 * 1024 * 1024
): Promise<SaveFileResult> {
  try {
    if (buffer.length > maxSizeBytes) {
      return {
        success: false,
        error: `Ukuran file melebihi batas maksimum (${Math.round(maxSizeBytes / (1024 * 1024))}MB).`,
      };
    }

    const ext = path.extname(originalName).toLowerCase();
    const safeExts = ['.jpg', '.jpeg', '.png', '.webp'];
    if (!safeExts.includes(ext)) {
      return {
        success: false,
        error: 'Format file tidak didukung. Harap gunakan format JPG, PNG, atau WebP.',
      };
    }

    // Buat nama file unik dan aman
    const timestamp = Date.now();
    const randomHex = Math.random().toString(36).substring(2, 9);
    const fileName = `media-${timestamp}-${randomHex}${ext}`;
    const destinationPath = path.join(UPLOAD_DIR, fileName);

    await fs.promises.writeFile(destinationPath, buffer);

    return {
      success: true,
      filePath: `/uploads/${fileName}`,
    };
  } catch (err: any) {
    console.error('Error saving file:', err);
    return {
      success: false,
      error: 'Gagal menyimpan file ke penyimpanan lokal: ' + err.message,
    };
  }
}

/**
 * Menghapus file dari folder lokal public/uploads/
 * @param relativePath Path relatif file (misal: /uploads/media-123.jpg)
 */
export async function deleteFile(relativePath: string): Promise<boolean> {
  try {
    if (!relativePath.startsWith('/uploads/')) {
      return false;
    }
    const fileName = path.basename(relativePath);
    const fullPath = path.join(UPLOAD_DIR, fileName);
    if (fs.existsSync(fullPath)) {
      await fs.promises.unlink(fullPath);
      return true;
    }
    return false;
  } catch (err) {
    console.error('Error deleting file:', err);
    return false;
  }
}

