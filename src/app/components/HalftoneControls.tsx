import React from 'react';
import { Slider } from "@/app/components/ui/slider";
import { Label } from "@/app/components/ui/label";
import { Button } from "@/app/components/ui/button";
import { Download, RotateCcw, Upload } from "lucide-react";
import { useDropzone } from 'react-dropzone';

export interface HalftoneSettings {
  contrast: number;
  brightness: number;
  angle: number;
  frequency: number;
  resolution: number;
  minWidth: number;
  maxWidth: number;
  type: 'lines' | 'dots' | 'squares';
  inverted: boolean;
  color: string;
  backgroundColor: string;
}

interface HalftoneControlsProps {
  settings: HalftoneSettings;
  updateSettings: (partial: Partial<HalftoneSettings>) => void;
  onUpload: (file: File) => void;
  onDownload: () => void;
  onReset: () => void;
}

export function HalftoneControls({ 
  settings, 
  updateSettings, 
  onUpload, 
  onDownload,
  onReset
}: HalftoneControlsProps) {
  
  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    multiple: false,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles?.[0]) {
        onUpload(acceptedFiles[0]);
      }
    }
  });

  return (
    <div className="w-80 bg-zinc-950 border-l border-zinc-800 p-6 flex flex-col gap-6 overflow-y-auto h-full text-zinc-100">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-bold tracking-tight">Halftone</h2>
        <p className="text-xs text-zinc-400">Generate vector-like halftone patterns.</p>
      </div>

      <div {...getRootProps()} className="border-2 border-dashed border-zinc-700 hover:border-zinc-500 rounded-lg p-6 text-center cursor-pointer transition-colors bg-zinc-900/50">
        <input {...getInputProps()} />
        <Upload className="mx-auto h-6 w-6 text-zinc-400 mb-2" />
        <p className="text-sm text-zinc-400">Drag image or click to upload</p>
      </div>

      {/* Type Selection */}
      <div className="space-y-3">
        <Label>Style</Label>
        <div className="grid grid-cols-3 gap-2">
          {['lines', 'dots', 'squares'].map((t) => (
            <Button
              key={t}
              variant={settings.type === t ? "default" : "outline"}
              className="capitalize h-8 text-xs"
              onClick={() => updateSettings({ type: t as any })}
            >
              {t}
            </Button>
          ))}
        </div>
      </div>

      {/* Angle */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <Label>Angle</Label>
          <span className="text-xs text-zinc-500">{settings.angle}°</span>
        </div>
        <Slider 
          value={[settings.angle]} 
          min={0} 
          max={90} 
          step={1}
          onValueChange={([val]) => updateSettings({ angle: val })}
        />
      </div>

      {/* Frequency */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <Label>Size (Spacing)</Label>
          <span className="text-xs text-zinc-500">{settings.frequency}px</span>
        </div>
        <Slider 
          value={[settings.frequency]} 
          min={4} 
          max={50} 
          step={1}
          onValueChange={([val]) => updateSettings({ frequency: val })}
        />
      </div>

      {/* Resolution */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <Label>Detail (Block Size)</Label>
          <span className="text-xs text-zinc-500">{settings.resolution}px</span>
        </div>
        <Slider 
          value={[settings.resolution]} 
          min={1} 
          max={100} 
          step={1}
          onValueChange={([val]) => updateSettings({ resolution: val })}
        />
      </div>

      {/* Contrast */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <Label>Contrast</Label>
          <span className="text-xs text-zinc-500">{settings.contrast}%</span>
        </div>
        <Slider 
          value={[settings.contrast]} 
          min={0} 
          max={200} 
          step={5}
          onValueChange={([val]) => updateSettings({ contrast: val })}
        />
      </div>

      {/* Brightness */}
      <div className="space-y-3">
        <div className="flex justify-between">
          <Label>Brightness</Label>
          <span className="text-xs text-zinc-500">{settings.brightness}%</span>
        </div>
        <Slider 
          value={[settings.brightness]} 
          min={0} 
          max={200} 
          step={5}
          onValueChange={([val]) => updateSettings({ brightness: val })}
        />
      </div>

       {/* Thickness Range */}
       <div className="space-y-3">
        <div className="flex justify-between">
          <Label>Line Width Range</Label>
          <span className="text-xs text-zinc-500">
            {(settings.minWidth * 100).toFixed(0)}% - {(settings.maxWidth * 100).toFixed(0)}%
          </span>
        </div>
        {/* We use two sliders for min/max to avoid dual-thumb complexity for now, or just trust simple sliders */}
        <div className="flex gap-2 items-center">
            <span className="text-[10px] text-zinc-500 w-6">Min</span>
            <Slider 
            value={[settings.minWidth * 100]} 
            min={0} 
            max={100} 
            step={5}
            onValueChange={([val]) => updateSettings({ minWidth: val / 100 })}
            />
        </div>
        <div className="flex gap-2 items-center">
            <span className="text-[10px] text-zinc-500 w-6">Max</span>
            <Slider 
            value={[settings.maxWidth * 100]} 
            min={0} 
            max={100} 
            step={5}
            onValueChange={([val]) => updateSettings({ maxWidth: val / 100 })}
            />
        </div>
      </div>


      {/* Colors & Invert */}
      <div className="space-y-3 pt-4 border-t border-zinc-800">
        <div className="flex items-center justify-between">
          <Label>Invert Colors</Label>
          <input 
            type="checkbox" 
            checked={settings.inverted}
            onChange={(e) => updateSettings({ inverted: e.target.checked })}
            className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-white accent-white"
          />
        </div>
        
        <div className="flex gap-4">
             <div className="flex-1 space-y-2">
                <Label className="text-xs">Foreground</Label>
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 relative rounded overflow-hidden border border-zinc-700 shrink-0">
                        <input 
                            type="color" 
                            value={settings.color}
                            onChange={(e) => updateSettings({ color: e.target.value })}
                            className="absolute -top-2 -left-2 h-12 w-12 p-0 border-0 cursor-pointer"
                        />
                    </div>
                    <input 
                        type="text"
                        value={settings.color}
                        onChange={(e) => updateSettings({ color: e.target.value })}
                        className="h-8 w-full bg-zinc-900 border border-zinc-700 rounded px-2 text-xs text-zinc-300 font-mono focus:outline-none focus:border-zinc-500"
                    />
                </div>
             </div>
             <div className="flex-1 space-y-2">
                <Label className="text-xs">Background</Label>
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 relative rounded overflow-hidden border border-zinc-700 shrink-0">
                        <input 
                            type="color" 
                            value={settings.backgroundColor}
                            onChange={(e) => updateSettings({ backgroundColor: e.target.value })}
                            className="absolute -top-2 -left-2 h-12 w-12 p-0 border-0 cursor-pointer"
                        />
                    </div>
                    <input 
                        type="text"
                        value={settings.backgroundColor}
                        onChange={(e) => updateSettings({ backgroundColor: e.target.value })}
                        className="h-8 w-full bg-zinc-900 border border-zinc-700 rounded px-2 text-xs text-zinc-300 font-mono focus:outline-none focus:border-zinc-500"
                    />
                </div>
             </div>
        </div>
      </div>

      <div className="mt-auto pt-6 flex gap-2">
        <Button variant="outline" className="flex-1" onClick={onReset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
        </Button>
        <Button className="flex-1" onClick={onDownload}>
            <Download className="w-4 h-4 mr-2" />
            Export
        </Button>
      </div>
    </div>
  );
}
