import React, { useState, useEffect, useCallback } from 'react';
import { HalftoneControls, HalftoneSettings } from '@/app/components/HalftoneControls';
import { CanvasPreview } from '@/app/components/CanvasPreview';

const exampleImage = "https://images.unsplash.com/photo-1641615873382-ab1541a039fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGFuZCUyMHdoaXRlJTIwcG9ydHJhaXQlMjBoaWdoJTIwY29udHJhc3R8ZW58MXx8fHwxNzY5MTg2NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const DEFAULT_SETTINGS: HalftoneSettings = {
  type: 'lines',
  contrast: 100,
  brightness: 100,
  angle: 45,
  frequency: 10,
  resolution: 4, // Default resolution
  minWidth: 0,
  maxWidth: 1,
  inverted: false,
  color: '#000000',
  backgroundColor: '#ffffff'
};

export default function App() {
  const [settings, setSettings] = useState<HalftoneSettings>(DEFAULT_SETTINGS);
  const [file, setFile] = useState<File | null>(null);
  const [downloadTrigger, setDownloadTrigger] = useState<(() => void) | null>(null);

  // Load default image
  useEffect(() => {
    const loadDefault = async () => {
      try {
        const response = await fetch(exampleImage);
        const blob = await response.blob();
        const defaultFile = new File([blob], "example.png", { type: "image/png" });
        setFile(defaultFile);
      } catch (e) {
        console.error("Failed to load default image", e);
      }
    };
    loadDefault();
  }, []);

  const updateSettings = (partial: Partial<HalftoneSettings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-white overflow-hidden font-sans">
       <HalftoneControls 
          settings={settings}
          updateSettings={updateSettings}
          onUpload={setFile}
          onDownload={() => downloadTrigger?.()}
          onReset={handleReset}
       />
       
       <CanvasPreview 
          imageFile={file}
          settings={settings}
          setDownloadTrigger={(cb) => setDownloadTrigger(() => cb)}
       />
    </div>
  );
}
