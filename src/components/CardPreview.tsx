import React, { forwardRef } from 'react';
import { Script, TextPosition } from '../types';
import { toCyrillic } from '../utils/transliterate';

interface CardPreviewProps {
  imageSrc: string | null;
  text: string;
  script: Script;
  textPosition: TextPosition;
  fontSize: number;
}

const CropMark = ({ top, left, width, height }: { top?: number; left?: number; bottom?: number; right?: number; width: number; height: number; }) => (
    <div
        className="absolute bg-black"
        style={{ top: `${top}px`, left: `${left}px`, width: `${width}px`, height: `${height}px` }}
    />
);

export const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(
  ({ imageSrc, text, script, textPosition, fontSize }, ref) => {
    // Dimensions calculated for 300 DPI print quality
    // 58mm = 2.283 inches * 300 DPI = ~685px
    // 87mm = 3.425 inches * 300 DPI = ~1028px
    const CARD_WIDTH_PX = 685;
    const CARD_HEIGHT_PX = 1028;
    const CONTAINER_PADDING = 40; // Space around the card for crop marks
    const CROP_MARK_LENGTH = 30;
    const CROP_MARK_THICKNESS = 2; // Increased for better visibility
    const CROP_MARK_OFFSET = 10;

    const displayText = script === Script.CYRILLIC && text ? toCyrillic(text) : text;

    const textStyle: React.CSSProperties = {
        fontSize: `${fontSize}px`,
        lineHeight: '1.2',
    };

    const cardContent = (
      <div className="w-full h-full flex flex-col p-8">
        {displayText && textPosition === TextPosition.ABOVE && (
          <p style={textStyle} className="text-center font-semibold mb-4 text-black">{displayText}</p>
        )}
        <div className="flex-grow flex items-center justify-center overflow-hidden">
          {imageSrc && <img src={imageSrc} alt="Generated pictogram" className="max-w-full max-h-full object-contain" />}
        </div>
        {displayText && textPosition === TextPosition.BELOW && (
          <p style={textStyle} className="text-center font-semibold mt-4 text-black">{displayText}</p>
        )}
      </div>
    );

    return (
      <div 
        ref={ref} 
        id="printable-area" 
        className="bg-white inline-block"
        style={{ padding: `${CONTAINER_PADDING}px`}}
        >
        <div
          className="relative bg-white border border-gray-200"
          style={{ width: CARD_WIDTH_PX, height: CARD_HEIGHT_PX }}
        >
            {/* Card Content */}
            {cardContent}
            
            {/* Crop Marks */}
            {/* Top-left */}
            <CropMark top={-CROP_MARK_OFFSET - CROP_MARK_THICKNESS} left={0} width={CROP_MARK_THICKNESS} height={CROP_MARK_LENGTH} />
            <CropMark top={0} left={-CROP_MARK_OFFSET - CROP_MARK_THICKNESS} width={CROP_MARK_LENGTH} height={CROP_MARK_THICKNESS} />

            {/* Top-right */}
            <CropMark top={0} left={CARD_WIDTH_PX - CROP_MARK_LENGTH} width={CROP_MARK_LENGTH} height={CROP_MARK_THICKNESS} />
            <CropMark top={-CROP_MARK_OFFSET - CROP_MARK_THICKNESS} left={CARD_WIDTH_PX - CROP_MARK_THICKNESS} width={CROP_MARK_THICKNESS} height={CROP_MARK_LENGTH} />

            {/* Bottom-left */}
            <CropMark top={CARD_HEIGHT_PX - CROP_MARK_LENGTH} left={-CROP_MARK_OFFSET - CROP_MARK_THICKNESS} width={CROP_MARK_THICKNESS} height={CROP_MARK_LENGTH} />
            <CropMark top={CARD_HEIGHT_PX - CROP_MARK_THICKNESS} left={0} width={CROP_MARK_LENGTH} height={CROP_MARK_THICKNESS} />

            {/* Bottom-right */}
            <CropMark top={CARD_HEIGHT_PX - CROP_MARK_LENGTH} left={CARD_WIDTH_PX - CROP_MARK_THICKNESS} width={CROP_MARK_THICKNESS} height={CROP_MARK_LENGTH} />
            <CropMark top={CARD_HEIGHT_PX - CROP_MARK_THICKNESS} left={CARD_WIDTH_PX - CROP_MARK_LENGTH} width={CROP_MARK_LENGTH} height={CROP_MARK_THICKNESS} />
        </div>
      </div>
    );
  }
);
CardPreview.displayName = "CardPreview";
