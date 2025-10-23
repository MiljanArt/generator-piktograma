import React, { useState } from 'react';

interface ApiKeyInputProps {
  onSaveKey: (key: string) => void;
}

export function ApiKeyInput({ onSaveKey }: ApiKeyInputProps): React.ReactElement {
  const [apiKey, setApiKey] = useState('');

  const handleSave = () => {
    if (apiKey.trim()) {
      onSaveKey(apiKey.trim());
    }
  };
  
  const Step = ({ number, title, children }: { number: number, title: string, children: React.ReactNode }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-indigo-500 text-white font-bold text-lg">
            {number}
        </div>
        <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-100">{title}</h3>
            <p className="mt-1 text-gray-400">{children}</p>
        </div>
    </div>
  );

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray-800 rounded-lg shadow-xl p-8 space-y-8">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-indigo-400">
            Dobrodošli u AI Asistent za Kartice!
          </h2>
          <p className="mt-2 text-center text-lg text-gray-400">
            Da biste počeli, potreban vam je vaš lični Google AI API ključ.
          </p>
        </div>
        
        <div className="space-y-6">
            <Step number={1} title="Otvorite Google AI Studio">
                Kliknite na link ispod da biste otišli na stranicu za kreiranje ključa. Prijavite se sa vašim Google nalogom.
                <br />
                <a 
                    href="https://aistudio.google.com/app/apikey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-indigo-400 hover:text-indigo-300 font-semibold underline"
                >
                    Idi na Google AI Studio &rarr;
                </a>
            </Step>
            <Step number={2} title="Kreirajte Novi API Ključ">
                Na stranici koja se otvori, kliknite na dugme <strong>"Create API key in new project"</strong>. Google će za vas generisati novi, jedinstveni ključ.
            </Step>
            <Step number={3} title="Kopirajte i Unesite Ključ">
                Kopirajte ceo generisani ključ (dugačak niz slova i brojeva) i unesite ga u polje ispod.
            </Step>
        </div>

        <div className="space-y-4">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Unesite vaš API ključ ovde..."
            />
            <button
              onClick={handleSave}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
            >
              Sačuvaj i Pokreni Aplikaciju
            </button>
        </div>

        <p className="text-xs text-gray-500 text-center">
            Vaš API ključ se čuva bezbedno isključivo u vašem pregledaču i ne deli se ni sa kim.
        </p>
      </div>
    </div>
  );
}
