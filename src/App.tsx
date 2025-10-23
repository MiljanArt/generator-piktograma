import React, { useState, useRef, useCallback, useLayoutEffect } from 'react';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import { v4 as uuidv4 } from 'uuid';
import { Controls } from './components/Controls';
import { CardPreview } from './components/CardPreview';
import { A4Preview } from './components/A4Preview';
import { Loader } from './components/Loader';
import { CardData, Script, TextPosition, ImageStyle, Language } from './types';
import { generateImage } from './services/geminiService';

function App(): React.ReactElement {
  // State for controls
  const [prompt, setPrompt] = useState<string>('');
  const [overlayText, setOverlayText] = useState<string>('');
  const [script, setScript] = useState<Script>(Script.LATIN);
  const [textPosition, setTextPosition] = useState<TextPosition>(TextPosition.BELOW);
  const [imageStyle, setImageStyle] = useState<ImageStyle>(ImageStyle.PICTOGRAM);
  const [language, setLanguage] = useState<Language>(Language.SR);
  const [fontSize, setFontSize] = useState<number>(60);
  
  // State for application logic
  // FIX: API key is now handled by `process.env.API_KEY` and should not be managed in component state or local storage.
  const [savedCards, setSavedCards] = useState<CardData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const a4PageRef = useRef<HTMLDivElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [a4Scale, setA4Scale] = useState(0.5);

  const resetControls = useCallback(() => {
    setPrompt('');
    setOverlayText('');
    setGeneratedImage(null);
    setError(null);
    setEditingCardId(null);
  }, []);

  const handleGenerate = useCallback(async () => {
    // FIX: API key check is no longer needed as it's handled by environment variables.
    if (!prompt) {
      setError('Molimo unesite opis slike.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      // FIX: The apiKey argument is no longer passed to generateImage.
      const imageSrc = await generateImage(prompt, imageStyle, language);
      setGeneratedImage(imageSrc);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Došlo je do nepoznate greške.';
      setError(`Greška pri generisanju slike: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, imageStyle, language]);

  const handleAddToSheet = () => {
    if (!generatedImage) return;

    const newCardData: CardData = {
      id: uuidv4(),
      imageSrc: generatedImage,
      text: overlayText,
      script,
      textPosition,
      fontSize,
      imageStyle,
      language,
      prompt,
    };
    
    if (savedCards.length < 9) {
      setSavedCards(prev => [newCardData, ...prev]);
    } else {
       setSavedCards(prev => [newCardData, ...prev.slice(0, 8)]);
    }
    resetControls();
  };

  const handleEditCard = (cardId: string) => {
    const cardToEdit = savedCards.find(card => card.id === cardId);
    if (cardToEdit) {
        setEditingCardId(cardId);
        setPrompt(cardToEdit.prompt);
        setOverlayText(cardToEdit.text);
        setScript(cardToEdit.script);
        setTextPosition(cardToEdit.textPosition);
        setImageStyle(cardToEdit.imageStyle);
        setLanguage(cardToEdit.language);
        setFontSize(cardToEdit.fontSize);
        setGeneratedImage(cardToEdit.imageSrc);
    }
  };

  const handleSaveChanges = () => {
    if (!editingCardId || !generatedImage) return;

    const updatedCard: CardData = {
      id: editingCardId,
      imageSrc: generatedImage,
      text: overlayText,
      script,
      textPosition,
      fontSize,
      imageStyle,
      language,
      prompt,
    };

    setSavedCards(savedCards.map(card => card.id === editingCardId ? updatedCard : card));
    resetControls();
  };
  
  const handleCancelEdit = () => {
    resetControls();
  };

  const handleDownloadPdf = async () => {
    if (!a4PageRef.current) return;
    try {
        const dataUrl = await toPng(a4PageRef.current, { quality: 1.0, pixelRatio: 1 });
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'mm',
            format: 'a4'
        });
        pdf.addImage(dataUrl, 'PNG', 0, 0, 210, 297);
        pdf.save('piktogram-kartice.pdf');
    } catch(err) {
        console.error("Greška pri kreiranju PDF-a:", err);
        setError("Nije uspelo kreiranje PDF-a. Pokušajte ponovo.");
    }
  };

  useLayoutEffect(() => {
    const updateScale = () => {
      if (previewContainerRef.current) {
        const containerWidth = previewContainerRef.current.offsetWidth;
        const A4_WIDTH_PX = 2480;
        setA4Scale(containerWidth / A4_WIDTH_PX);
      }
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [savedCards]);

  const isEditing = editingCardId !== null;
  
  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans">
      <header className="bg-gray-800 p-4 shadow-md flex justify-between items-center">
        <div>
            <h1 className="text-xl sm:text-3xl font-bold text-indigo-400">AI Asistent za Kartice</h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">Kreirajte edukativne kartice uz pomoć veštačke inteligencije</p>
        </div>
        {/* FIX: The button to change API key is removed as API key is handled by environment variables. */}
      </header>
      
      <main className="container mx-auto p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <Controls
            prompt={prompt}
            setPrompt={setPrompt}
            overlayText={overlayText}
            setOverlayText={setOverlayText}
            script={script}
            setScript={setScript}
            textPosition={textPosition}
            setTextPosition={setTextPosition}
            imageStyle={imageStyle}
            setImageStyle={setImageStyle}
            language={language}
            setLanguage={setLanguage}
            fontSize={fontSize}
            setFontSize={setFontSize}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            isEditing={isEditing}
          />
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col justify-between min-h-[550px]">
          <div className="flex-grow flex items-center justify-center">
            {isLoading ? (
              <Loader />
            ) : error ? (
              <div className="text-red-400 text-center p-4">
                <p className="font-semibold text-lg">Došlo je do greške</p>
                <p className="mt-2 text-sm">{error}</p>
              </div>
            ) : (
                <div className="aspect-[58/87] w-full max-w-sm mx-auto flex items-center justify-center">
                 <div className="transform scale-[0.4] sm:scale-50 origin-center">
                    <CardPreview
                        imageSrc={generatedImage}
                        text={overlayText}
                        script={script}
                        textPosition={textPosition}
                        fontSize={fontSize}
                    />
                 </div>
              </div>
            )}
          </div>
           {generatedImage && !isLoading && (
              <div className="mt-4 flex flex-col sm:flex-row gap-4">
                  {isEditing ? (
                    <>
                      <button onClick={handleSaveChanges} className="w-full flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                          Sačuvaj izmene
                      </button>
                      <button onClick={handleCancelEdit} className="w-full flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                          Poništi
                      </button>
                    </>
                  ) : (
                     <button onClick={handleAddToSheet} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                        Dodaj na A4 list
                    </button>
                  )}
              </div>
          )}
        </div>
      </main>

      {savedCards.length > 0 && (
         <section className="container mx-auto px-4 sm:px-8 pb-8">
            <h2 className="text-2xl font-bold mb-4 text-center">Priprema za štampu (A4)</h2>
            <div ref={previewContainerRef} className="bg-gray-800 p-4 rounded-lg shadow-lg overflow-x-auto">
                <div style={{ transform: `scale(${a4Scale})`, transformOrigin: 'top left' }}>
                     <A4Preview ref={a4PageRef} cards={savedCards} onEditCard={handleEditCard} editingCardId={editingCardId} />
                </div>
            </div>
            <div className="mt-6 flex justify-center gap-4">
                 <button onClick={handleDownloadPdf} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg">
                    Preuzmi kao PDF
                </button>
            </div>
        </section>
      )}
    </div>
  );
}

export default App;
