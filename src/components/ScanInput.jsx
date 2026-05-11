import React, { useState, useRef } from 'react';
import { classifyWasteItem } from '../lib/apiClient';

function ScanInput({ onResult, isLoading, setIsLoading, loadingMessage, setLoadingMessage }) {
  const [activeTab, setActiveTab] = useState('text');
  const [description, setDescription] = useState('');
  const [imageBase64, setImageBase64] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [errorBanner, setErrorBanner] = useState('');
  const fileInputRef = useRef(null);

  const chips = [
    "🧴 Plastic Bottle", "📄 Newspaper", "🍌 Banana Peel", "🫙 Glass Jar", 
    "📦 Cardboard Box", "🔋 Used Battery", "☕ Coffee Cup", "🥫 Aluminum Can"
  ];

  const handleChipClick = (chip) => {
    // extract just the text part (strip emoji)
    const textPart = chip.split(' ').slice(1).join(' ');
    setDescription(textPart);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const fullBase64 = reader.result;
        setImagePreview(fullBase64);
        // Strip the data:image/jpeg;base64, prefix for the API
        const base64Data = fullBase64.split(',')[1];
        setImageBase64(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImagePreview('');
    setImageBase64('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!description && !imageBase64) return;

    setIsLoading(true);
    setLoadingMessage("Analyzing your item...");
    setErrorBanner('');

    try {
      const result = await classifyWasteItem(description, imageBase64);
      result.id = crypto.randomUUID();
      result.timestamp = new Date().toISOString();
      result.inputMethod = imageBase64 ? 'image' : 'text';
      onResult(result);
    } catch (err) {
      setErrorBanner("⚠️ Classification failed. Please check your connection and retry.");
    } finally {
      setIsLoading(false);
    }
  };

  const isDisabled = isLoading || (!description && !imageBase64);

  return (
    <div className="w-full max-w-[640px] mx-auto bg-white rounded-2xl shadow-lg border border-green-200 overflow-hidden">
      <div className="flex border-b border-green-100">
        <button 
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-3 text-sm font-semibold transition-colors ${activeTab === 'text' ? 'bg-green-50 text-green-700 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          📝 Describe Item
        </button>
        <button 
          onClick={() => setActiveTab('image')}
          className={`flex-1 py-3 text-sm font-semibold transition-colors ${activeTab === 'image' ? 'bg-green-50 text-green-700 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          📷 Upload Photo
        </button>
      </div>

      <div className="p-6 space-y-4">
        {activeTab === 'text' && (
          <div className="space-y-3">
            <div className="relative">
              <textarea 
                rows="4" 
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, 300))}
                placeholder="e.g. empty plastic water bottle, crumpled newspaper, banana peel..."
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all resize-none text-gray-700 placeholder-gray-400"
              />
              <span className="absolute bottom-3 right-3 text-xs text-gray-400 font-mono">
                {description.length} / 300
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {chips.map((chip, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleChipClick(chip)}
                  className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full hover:bg-green-200 transition-colors cursor-pointer border border-green-200"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'image' && (
          <div className="space-y-3">
            {!imagePreview ? (
              <div 
                className="border-2 border-dashed border-green-300 bg-green-50/50 rounded-xl min-h-[160px] flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition-colors relative"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="text-4xl mb-2">📷</div>
                <p className="text-sm text-green-800 font-medium">Drop image here or click to upload</p>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </div>
            ) : (
              <div className="relative border border-gray-200 rounded-xl p-2 bg-gray-50 flex justify-center">
                <img src={imagePreview} alt="Preview" className="max-h-[200px] object-cover rounded-lg" />
                <button 
                  onClick={clearImage}
                  className="absolute top-4 right-4 w-8 h-8 bg-gray-900/60 text-white rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors shadow-lg"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        )}

        <div className="pt-2">
          <button 
            onClick={handleSubmit}
            disabled={isDisabled}
            className="w-full bg-green-600 text-white rounded-xl py-3 font-semibold hover:bg-green-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{loadingMessage}</span>
              </>
            ) : (
              "Classify Waste ♻️"
            )}
          </button>
          
          {errorBanner && (
            <div className="mt-3 p-2 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200 text-center font-medium">
              {errorBanner}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ScanInput;
