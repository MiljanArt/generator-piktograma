export enum Script {
  LATIN = 'latin',
  CYRILLIC = 'cyrillic',
}

export enum TextPosition {
  ABOVE = 'above',
  BELOW = 'below',
}

export enum ImageStyle {
  PHOTO = 'photo',
  PICTOGRAM = 'pictogram',
}

export enum Language {
  SR = 'sr',
  EN = 'en',
}

export interface CardData {
  id: string;
  imageSrc: string;
  text: string;
  script: Script;
  textPosition: TextPosition;
  fontSize: number;
  imageStyle: ImageStyle;
  language: Language;
  prompt: string;
}
