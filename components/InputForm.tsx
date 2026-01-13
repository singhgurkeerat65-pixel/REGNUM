import React, { useRef, useState } from 'react';
import { Upload, X, FileText, AlertCircle } from 'lucide-react';
import { CreditFormData } from '../types';

interface InputFormProps {
  onSubmit: (data: CreditFormData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [textInput, setTextInput] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      // Limit to 3 files for safety
      setFiles((prev) => [...prev, ...newFiles].slice(0, 3));
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput && files.length === 0) return;
    onSubmit({ textInput, files });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md border border-slate-200 p-6 space-y-6">
      <div>
        <label htmlFor="credit-details" className="block text-sm font-semibold text-slate-900 mb-2">
          Report Details & Context
        </label>
        <p className="text-sm text-slate-500 mb-3">
          Paste the relevant sections of your credit report (Equifax/TransUnion) or describe your situation. 
          Include account status, dates, and balances.
        </p>
        <textarea
          id="credit-details"
          className="w-full h-48 p-4 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-900 placeholder-slate-400 resize-y"
          placeholder="Example: I have a collections account from Rogers dated 2019 for $450. It shows as 'Open'. I also have a late payment on my TD Visa from last month..."
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-900 mb-2">
          Upload Screenshots (Optional)
        </label>
        <p className="text-xs text-slate-500 mb-3">
          Images are analyzed securely. Please redact sensitive info like full SIN or DOB before uploading if possible.
        </p>
        
        <div className="flex flex-wrap gap-3 mb-3">
            {files.map((file, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full text-sm border border-slate-200">
                    <span className="truncate max-w-[150px]">{file.name}</span>
                    <button type="button" onClick={() => removeFile(idx)} className="text-slate-500 hover:text-red-500">
                        <X size={14} />
                    </button>
                </div>
            ))}
        </div>

        <div className="flex items-center gap-4">
            <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading || files.length >= 3}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
            <Upload size={16} />
            {files.length >= 3 ? 'Max Files Reached' : 'Add Image'}
            </button>
            <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            multiple
            />
            <span className="text-xs text-slate-400">
                Supports PNG, JPG (Max 3 files)
            </span>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
         <div className="flex items-start gap-2 max-w-[60%]">
             <AlertCircle className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
             <p className="text-xs text-slate-400 leading-tight">
                 This tool provides information based on Canadian regulations but is not a substitute for professional legal advice.
             </p>
         </div>
        <button
          type="submit"
          disabled={isLoading || (!textInput && files.length === 0)}
          className={`
            px-6 py-3 rounded-lg font-semibold text-white shadow-md transition-all
            ${isLoading || (!textInput && files.length === 0)
              ? 'bg-slate-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:transform active:scale-95'
            }
          `}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Analyzing...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <FileText size={18} />
              Generate Strategy
            </span>
          )}
        </button>
      </div>
    </form>
  );
};

export default InputForm;
