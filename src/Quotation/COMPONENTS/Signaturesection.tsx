import React, { useRef, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, PenLine, RotateCcw, X } from "lucide-react";
import { QuotationFormValues } from "@/Quotation/types";

interface SignatureSectionProps {
  form: UseFormReturn<QuotationFormValues>;
}

const SignatureSection: React.FC<SignatureSectionProps> = ({ form }) => {
  const [signatureUrl, setSignatureUrl] = useState<string | null>(null);
  const [signatureLabel, setSignatureLabel] = useState("Authorised Signatory");
  const [isDrawing, setIsDrawing] = useState(false);
  const [showPad, setShowPad] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    lastPos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current || !lastPos.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(x, y);
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.stroke();
    lastPos.current = { x, y };
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (canvasRef.current) {
      const url = canvasRef.current.toDataURL();
      setSignatureUrl(url);
    }
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      setSignatureUrl(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setSignatureUrl(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="border rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Signature</h3>
        <button type="button" className="text-gray-400 hover:text-gray-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Signature display / pad */}
      <div className="flex flex-col items-center gap-3">
        {showPad ? (
          <div className="border rounded-lg overflow-hidden bg-gray-50">
            <canvas
              ref={canvasRef}
              width={300}
              height={150}
              className="cursor-crosshair"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
            />
          </div>
        ) : signatureUrl ? (
          <div className="border rounded-lg p-4 bg-white">
            <img src={signatureUrl} alt="Signature" className="h-20 object-contain" />
          </div>
        ) : (
          <div className="w-52 h-20 border-b-2 border-gray-300 flex items-end justify-center pb-1">
            <span className="text-xs text-gray-400">Sign here</span>
          </div>
        )}

        {/* Actions */}
        <button
          type="button"
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700"
          onClick={clearCanvas}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>

        <div className="flex flex-col gap-2 w-full max-w-xs">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full text-xs"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-3.5 h-3.5 mr-2" />
            Upload Signature
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full text-xs"
            onClick={() => setShowPad((s) => !s)}
          >
            <PenLine className="w-3.5 h-3.5 mr-2" />
            Use Signature Pad
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />

        {/* Signature Label */}
        <div className="w-full max-w-xs">
          <Label className="text-xs text-gray-500 mb-1 block">Add signature label</Label>
          <div className="flex items-center gap-2">
            <Input
              value={signatureLabel}
              onChange={(e) => setSignatureLabel(e.target.value)}
              className="text-sm"
            />
            <button type="button" className="text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignatureSection;