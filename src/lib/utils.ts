
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function simulateFileProcessing(
  callback: (result: { success: boolean; data?: any; error?: string }) => void,
  timeout = 2000
) {
  return setTimeout(() => {
    // Simulate successful processing
    const success = Math.random() > 0.1; // 90% success rate
    
    if (success) {
      callback({
        success: true,
        data: {
          fileName: `processed-file-${Date.now()}.pdf`,
          fileSize: Math.floor(Math.random() * 1000000) + 100000, // Random file size
          url: '#'
        }
      });
    } else {
      callback({
        success: false,
        error: 'An error occurred during processing. Please try again.'
      });
    }
  }, timeout);
}
