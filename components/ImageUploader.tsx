import React, { useCallback } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface Props {
  onImageSelect: (file: File) => void;
  onSampleSelect: () => void;
  disabled?: boolean;
}

const ImageUploader: React.FC<Props> = ({ onImageSelect, onSampleSelect, disabled }) => {
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelect(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (disabled) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelect(e.dataTransfer.files[0]);
    }
  }, [onImageSelect, disabled]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div 
        className={`border-2 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all duration-300 ${
          disabled ? 'opacity-50 cursor-not-allowed border-slate-700 bg-slate-800/30' : 
          'border-slate-600 bg-slate-800/50 hover:border-emerald-500 hover:bg-slate-800 cursor-pointer'
        }`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <label className={`flex flex-col items-center justify-center gap-4 ${disabled ? 'pointer-events-none' : 'cursor-pointer'}`}>
          <div className="bg-slate-700 p-4 rounded-full">
            <Upload className="text-emerald-400" size={32} />
          </div>
          <div>
            <h3 className="text-xl font-medium text-white mb-2">Upload Street Image</h3>
            <p className="text-slate-400 text-sm">Drag & drop or click to browse</p>
          </div>
          <input 
            type="file" 
            className="hidden" 
            accept="image/*"
            onChange={handleFileChange}
            disabled={disabled}
          />
        </label>
      </div>

      <div className="flex items-center justify-center gap-4">
        <div className="h-px bg-slate-800 flex-1"></div>
        <span className="text-slate-500 text-xs uppercase tracking-widest">Or try a sample</span>
        <div className="h-px bg-slate-800 flex-1"></div>
      </div>

      <button
        onClick={onSampleSelect}
        disabled={disabled}
        className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 py-3 rounded-xl flex items-center justify-center gap-2 transition-all hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ImageIcon size={18} />
        Analyze Salt Lake, Kolkata Sample
      </button>
    </div>
  );
};

export default ImageUploader;