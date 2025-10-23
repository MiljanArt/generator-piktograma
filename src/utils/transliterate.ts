const latinToCyrillicMap: { [key: string]: string } = {
  'A': 'А', 'B': 'Б', 'V': 'В', 'G': 'Г', 'D': 'Д', 'Đ': 'Ђ', 'E': 'Е', 'Ž': 'Ж', 'Z': 'З', 'I': 'И', 'J': 'Ј', 'K': 'К', 'L': 'Л', 'M': 'М', 'N': 'Н', 'O': 'О', 'P': 'П', 'R': 'Р', 'S': 'С', 'T': 'Т', 'Ć': 'Ћ', 'U': 'У', 'F': 'Ф', 'H': 'Х', 'C': 'Ц', 'Č': 'Ч', 'Š': 'Ш',
  'a': 'а', 'b': 'б', 'v': 'в', 'g': 'г', 'd': 'д', 'đ': 'ђ', 'e': 'е', 'ž': 'ж', 'z': 'з', 'i': 'и', 'j': 'ј', 'k': 'к', 'l': 'л', 'm': 'м', 'n': 'н', 'o': 'о', 'p': 'п', 'r': 'р', 's': 'с', 't': 'т', 'ć': 'ћ', 'u': 'у', 'f': 'ф', 'h': 'х', 'c': 'ц', 'č': 'ч', 'š': 'ш',
};

const digraphs: { [key: string]: string } = {
  'Dž': 'Џ', 'dž': 'џ', 'Lj': 'Љ', 'lj': 'љ', 'Nj': 'Њ', 'nj': 'њ',
};

export function toCyrillic(text: string): string {
  let cyrillicText = text;

  // First, replace digraphs to avoid incorrect single-character replacements (e.g., 'nj' becoming 'нј' instead of 'њ')
  for (const digraph in digraphs) {
    cyrillicText = cyrillicText.replace(new RegExp(digraph, 'g'), digraphs[digraph]);
  }

  // Then, replace the remaining single characters
  let result = '';
  for (let i = 0; i < cyrillicText.length; i++) {
    const char = cyrillicText[i];
    result += latinToCyrillicMap[char] || char;
  }
  
  return result;
}
