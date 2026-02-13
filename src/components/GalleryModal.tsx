import React from "react";

type Props = {
  photos: string[];
  onClose: () => void;
};

const GalleryModal: React.FC<Props> = ({ photos, onClose }) => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
      <div className="bg-white w-[90%] max-w-5xl rounded-xl shadow-xl">
        
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-lg">
            Photos ({photos.length})
          </h2>

          <button onClick={onClose} className="text-xl">
            ✕
          </button>
        </div>

        <div className="p-4 max-h-[70vh] overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {photos.map((photo, index) => (
              <img
                key={index}
                src={photo}
                className="w-full h-48 object-cover rounded-lg"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;
