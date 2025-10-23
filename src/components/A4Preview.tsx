import React, { forwardRef } from 'react';
import { CardData } from '../types';
import { CardPreview } from './CardPreview';

interface A4PreviewProps {
  cards: CardData[];
  onEditCard: (cardId: string) => void;
  editingCardId?: string | null;
}

// A4 at 300 DPI: 210mm x 297mm => 8.27in x 11.69in => 2480 x 3508 pixels
const A4_WIDTH_PX = 2480;
const A4_HEIGHT_PX = 3508;

// The total size of one CardPreview component with its surrounding padding for crop marks is 765px x 1108px.
const CARD_COMPONENT_WIDTH = 765;
const CARD_COMPONENT_HEIGHT = 1108;

// --- New layout calculation for maximized safe printer margins ---

// Calculate the total remaining space after laying out 3x3 cards.
const remainingHorizontalSpace = A4_WIDTH_PX - (3 * CARD_COMPONENT_WIDTH);
const remainingVerticalSpace = A4_HEIGHT_PX - (3 * CARD_COMPONENT_HEIGHT);

// The remaining space is divided equally for the margins on both sides.
// This places the cards edge-to-edge (zero gap) to maximize the outer margin.
const HORIZONTAL_MARGIN_PX = Math.floor(remainingHorizontalSpace / 2);
const VERTICAL_MARGIN_PX = Math.floor(remainingVerticalSpace / 2);

export const A4Preview = forwardRef<HTMLDivElement, A4PreviewProps>(({ cards, onEditCard, editingCardId }, ref) => {
  return (
    <div
      ref={ref}
      id="a4-printable-area"
      className="bg-white flex items-center justify-center" // Use flexbox to ensure perfect centering
      style={{
        width: A4_WIDTH_PX,
        height: A4_HEIGHT_PX,
        boxSizing: 'border-box',
      }}
    >
      <div
        className="grid grid-cols-3"
        style={{
            padding: `${VERTICAL_MARGIN_PX}px ${HORIZONTAL_MARGIN_PX}px`,
            // Gap is set to 0 to maximize outer margins
            gap: `0px`,
            // The grid dimensions are defined by its content and padding
        }}
      >
        {cards.map(card => (
          <div key={card.id} className="relative group">
            <div className={`transition-all duration-300 ${editingCardId === card.id ? 'ring-4 ring-blue-500' : ''}`}>
                <CardPreview
                imageSrc={card.imageSrc}
                text={card.text}
                script={card.script}
                textPosition={card.textPosition}
                fontSize={card.fontSize}
                />
            </div>
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEditCard(card.id)}
                className="bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-2xl hover:bg-blue-700 transition-colors"
              >
                Uredi
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

A4Preview.displayName = 'A4Preview';
