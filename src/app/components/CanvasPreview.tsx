import React, { useEffect, useRef, useState } from 'react';
import { HalftoneOptions, processHalftone } from '@/lib/halftone-logic';
import { Loader2 } from 'lucide-react';

interface CanvasPreviewProps {
  imageFile: File | null;
  settings: HalftoneOptions;
  setDownloadTrigger: (cb: () => void) => void;
}

export function CanvasPreview({ imageFile, settings, setDownloadTrigger }: CanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Load image when file changes
  useEffect(() => {
    if (!imageFile) {
        // Load default example if no file
        return;
    }

    setLoading(true);
    const img = new Image();
    const url = URL.createObjectURL(imageFile);
    
    img.onload = () => {
      setOriginalImage(img);
      setDimensions({ width: img.width, height: img.height });
      URL.revokeObjectURL(url);
      setLoading(false);
    };
    img.src = url;
  }, [imageFile]);

  // Process halftone when settings or image change
  useEffect(() => {
    if (!originalImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Use a timeout to allow UI to update (show loading) if processing is heavy
    // Though for canvas 2d it's usually fast enough to be sync for reasonable sizes
    // We resize canvas to image size for full resolution export
    canvas.width = originalImage.width;
    canvas.height = originalImage.height;

    // Draw original to get data
    ctx.drawImage(originalImage, 0, 0);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    processHalftone(ctx, canvas.width, canvas.height, imgData, settings);

  }, [originalImage, settings]);

  // Handle download
  useEffect(() => {
    setDownloadTrigger(() => {
      if (!canvasRef.current) return;
      const link = document.createElement('a');
      link.download = 'halftone-export.png';
      link.href = canvasRef.current.toDataURL('image/png');
      link.click();
    });
  }, [setDownloadTrigger]);

  if (!originalImage && !imageFile) {
    return (
      <div className="flex-1 flex items-center justify-center bg-zinc-900 text-zinc-500">
        <p>No image selected</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-zinc-900 overflow-auto flex items-center justify-center p-8 relative" ref={containerRef}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/80 z-10">
          <Loader2 className="w-8 h-8 animate-spin text-white" />
        </div>
      )}
      <div className="relative shadow-2xl shadow-black/50">
         {/* We scale the canvas visually to fit the screen but keep resolution */}
         <canvas 
            ref={canvasRef} 
            className="max-w-full max-h-[80vh] block bg-white"
            style={{ imageRendering: 'pixelated' }} // Optional, for style
         />
      </div>
    </div>
  );
}
