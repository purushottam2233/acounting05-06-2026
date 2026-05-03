import React, { useState } from "react";
import { ImageIcon } from "lucide-react";
import ImageCropModal from "../modals/ImageCropModal";

interface BusinessLogoUploadProps {
  value?: string;
  onChange: (url: string) => void;
}

const BusinessLogoUpload: React.FC<BusinessLogoUploadProps> = ({ value, onChange }) => {
  const [showCropModal, setShowCropModal] = useState(false);

  return (
    <>
      <div
        className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-all min-w-[180px] min-h-[100px] flex flex-col items-center justify-center ${
          value
            ? "border-purple-300 bg-purple-50"
            : "border-gray-300 hover:border-purple-400 hover:bg-gray-50"
        }`}
        onClick={() => setShowCropModal(true)}
      >
        {value ? (
          <div className="flex flex-col items-center gap-2">
            <img
              src={value}
              alt="Business logo"
              className="h-16 w-16 object-contain rounded"
            />
            <p className="text-xs text-purple-600 font-medium">Click to change</p>
          </div>
        ) : (
          <>
            <ImageIcon className="w-8 h-8 text-purple-400 mb-2" />
            <p className="text-sm font-medium text-gray-700">Add Business Logo</p>
            <p className="text-xs text-gray-500 mt-1">
              Resolution up to 1080×1080px.
            </p>
            <p className="text-xs text-gray-500">PNG or JPEG file.</p>
          </>
        )}
      </div>

      <ImageCropModal
        open={showCropModal}
        onClose={() => setShowCropModal(false)}
        onSave={(url) => {
          onChange(url);
          setShowCropModal(false);
        }}
        title="Add Business Logo"
      />
    </>
  );
};

export default BusinessLogoUpload;