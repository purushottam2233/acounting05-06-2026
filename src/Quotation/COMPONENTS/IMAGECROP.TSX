import React, { useState, useRef, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Crop, ZoomIn, ZoomOut, RotateCcw, Upload } from "lucide-react";

interface ImageCropModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (croppedImageUrl: string, originalFile: File) => void;
  title?: string;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

const ImageCropModal: React.FC<ImageCropModalProps> = ({
  open,
  onClose,
  onSave,
  title = "Upload Image",
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [cropArea, setCropArea] = useState<CropArea>({ x: 0, y: 0, width: 200, height: 200 });
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [useOriginal, setUseOriginal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
      alert("Please select a JPG or PNG image");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      alert("File size must be less than 20MB");
      return;
    }
    setOriginalFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageSrc(e.target?.result as string);
      setZoom(1);
      setUseOriginal(false);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect]
  );

  const handleCropAndSave = useCallback(() => {
    if (!imageSrc || !originalFile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const img = new Image();
    img.onload = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = 1080;
      canvas.height = 1080;
      ctx.drawImage(img, 0, 0, 1080, 1080);
      const croppedUrl = canvas.toDataURL("image/png");
      onSave(croppedUrl, originalFile);
      handleClose();
    };
    img.src = imageSrc;
  }, [imageSrc, originalFile, onSave]);

  const handleSaveOriginal = useCallback(() => {
    if (!imageSrc || !originalFile) return;
    onSave(imageSrc, originalFile);
    handleClose();
  }, [imageSrc, originalFile, onSave]);

  const handleClose = () => {
    setImageSrc(null);
    setOriginalFile(null);
    setZoom(1);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crop className="w-4 h-4 text-purple-600" />
            {title}
          </DialogTitle>
        </DialogHeader>

        <canvas ref={canvasRef} className="hidden" />

        {!imageSrc ? (
          <div
            className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
              isDragging
                ? "border-purple-500 bg-purple-50"
                : "border-gray-300 hover:border-purple-400 hover:bg-gray-50"
            }`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700 mb-1">
              Click to upload or drag & drop
            </p>
            <p className="text-xs text-gray-500">
              JPG or PNG · Max 1080×1080px · Up to 20MB
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFileSelect(f);
              }}
            />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Preview */}
            <div className="relative bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center"
              style={{ height: 280 }}>
              <img
                ref={imageRef}
                src={imageSrc}
                alt="Preview"
                className="max-w-full max-h-full object-contain transition-transform"
                style={{ transform: `scale(${zoom})` }}
              />
              {/* Crop overlay hint */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="border-2 border-white/70 shadow-lg"
                  style={{ width: 200, height: 200, boxShadow: "0 0 0 9999px rgba(0,0,0,0.35)" }} />
              </div>
            </div>

            {/* Zoom controls */}
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <div className="flex-1 relative">
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoom((z) => Math.min(3, z + 0.1))}
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => { setImageSrc(null); setOriginalFile(null); }}
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>

            {/* Action options */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1 text-sm"
                onClick={handleSaveOriginal}
              >
                Use Original
              </Button>
              <Button
                type="button"
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-sm"
                onClick={handleCropAndSave}
              >
                Crop & Save
              </Button>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button type="button" variant="ghost" onClick={handleClose}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ImageCropModal;