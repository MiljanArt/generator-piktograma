import React from 'react';
import { Script, TextPosition, ImageStyle, Language } from '../types';

interface ControlsProps {
  prompt: string;
  setPrompt: (value: string) => void;
  overlayText: string;
  setOverlayText: (value: string) => void;
  script: Script;
  setScript: (value: Script) => void;
  textPosition: TextPosition;
  setTextPosition: (value: TextPosition) => void;
  imageStyle: ImageStyle;
  setImageStyle: (value: ImageStyle) => void;
  language: Language;
  setLanguage: (value: Language) => void;
  fontSize: number;
  setFontSize: (value: number) => void;
  onGenerate: () => void;
  isLoading: boolean;
  isEditing: boolean;
}

export function Controls({
  prompt,
  setPrompt,
  overlayText,
  setOverlayText,
  script,
  setScript,
  textPosition,
  setTextPosition,
  imageStyle,
  setImageStyle,
  language,
  setLanguage,
  fontSize,
  setFontSize,
  onGenerate,
  isLoading,
  isEditing,
}: ControlsProps): React.ReactElement {
  
  const RadioButton = ({ id, name, value, checked, onChange, label } : { id: string; name: string; value: string; checked: boolean; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; label: string }) => (
    <div className="flex items-center">
      <input
        id={id}
        name={name}
        type="radio"
        value={value}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 bg-gray-700"
      />
      <label htmlFor={id} className="ml-3 block text-sm font-medium text-gray-300">
        {label}
      </label>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-1">
          1. Opis slike
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
          placeholder="Npr. 'Plava lopta', 'Žuti automobil', 'Pas sedi'..."
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
         <fieldset>
            <legend className="text-sm font-medium text-gray-300 mb-2">Jezik opisa</legend>
            <div className="flex gap-4">
                <RadioButton 
                    id="lang-sr" 
                    name="language" 
                    value={Language.SR} 
                    checked={language === Language.SR} 
                    onChange={() => setLanguage(Language.SR)} 
                    label="Srpski" 
                />
                <RadioButton 
                    id="lang-en" 
                    name="language" 
                    value={Language.EN} 
                    checked={language === Language.EN} 
                    onChange={() => setLanguage(Language.EN)} 
                    label="Engleski" 
                />
            </div>
        </fieldset>
        <fieldset>
            <legend className="text-sm font-medium text-gray-300 mb-2">Stil slike</legend>
            <div className="flex gap-4">
                <RadioButton 
                    id="style-photo" 
                    name="imageStyle" 
                    value={ImageStyle.PHOTO} 
                    checked={imageStyle === ImageStyle.PHOTO} 
                    onChange={() => setImageStyle(ImageStyle.PHOTO)} 
                    label="Fotografija" 
                />
                <RadioButton 
                    id="style-pictogram" 
                    name="imageStyle" 
                    value={ImageStyle.PICTOGRAM} 
                    checked={imageStyle === ImageStyle.PICTOGRAM} 
                    onChange={() => setImageStyle(ImageStyle.PICTOGRAM)} 
                    label="Piktogram" 
                />
            </div>
        </fieldset>
      </div>

      <div>
        <label htmlFor="overlayText" className="block text-sm font-medium text-gray-300 mb-1">
          2. Tekst na kartici (opciono)
        </label>
        <input
          id="overlayText"
          type="text"
          value={overlayText}
          onChange={(e) => setOverlayText(e.target.value)}
          className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
          placeholder="Npr. 'Lopta', 'Auto', 'Pas'..."
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <fieldset>
          <legend className="text-sm font-medium text-gray-300 mb-2">3. Pismo</legend>
          <div className="flex gap-4">
              <RadioButton 
                id="latin" 
                name="script" 
                value={Script.LATIN} 
                checked={script === Script.LATIN} 
                onChange={() => setScript(Script.LATIN)} 
                label="Latinica" 
              />
              <RadioButton 
                id="cyrillic" 
                name="script" 
                value={Script.CYRILLIC} 
                checked={script === Script.CYRILLIC} 
                onChange={() => setScript(Script.CYRILLIC)} 
                label="Ćirilica" 
              />
          </div>
        </fieldset>
        
        <fieldset>
          <legend className="text-sm font-medium text-gray-300 mb-2">4. Pozicija teksta</legend>
          <div className="flex gap-4">
             <RadioButton 
                id="above" 
                name="position" 
                value={TextPosition.ABOVE} 
                checked={textPosition === TextPosition.ABOVE} 
                onChange={() => setTextPosition(TextPosition.ABOVE)} 
                label="Iznad slike" 
              />
              <RadioButton 
                id="below" 
                name="position" 
                value={TextPosition.BELOW} 
                checked={textPosition === TextPosition.BELOW} 
                onChange={() => setTextPosition(TextPosition.BELOW)} 
                label="Ispod slike" 
              />
          </div>
        </fieldset>
      </div>
      
      <div>
        <label htmlFor="fontSize" className="block text-sm font-medium text-gray-300 mb-1">
          5. Veličina fonta: <span className="font-bold">{fontSize}px</span>
        </label>
        <input
          id="fontSize"
          type="range"
          min="40"
          max="80"
          step="2"
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
        />
      </div>


      <div>
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Generisanje...' : isEditing ? 'Generiši novu sliku' : 'Generiši karticu'}
        </button>
      </div>
    </div>
  );
}
