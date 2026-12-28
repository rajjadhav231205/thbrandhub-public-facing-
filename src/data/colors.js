export const COLORS = [
  { name: 'Cream', hex: '#FAFAEF', role: 'Ground' },
  { name: 'Ink', hex: '#181818', role: 'Text and dark scenes' },
  { name: 'Yellow', hex: '#FFE700', role: 'The decisive fill' },
  { name: 'Soft tint', hex: '#FBF4C0', role: 'Quiet support fill' },
  { name: 'Secondary', hex: '#646464', role: 'Labels and meta' },
  { name: 'Hairline', hex: '#E2DECC', role: 'Rules and borders' },
];
const MOODS = {
  'Cream|Ink': 'Editorial contrast', 'Cream|Yellow': 'Bright but grounded',
  'Cream|Soft tint': 'Quiet warmth', 'Cream|Secondary': 'Soft neutral',
  'Cream|Hairline': 'Subtle structure', 'Ink|Yellow': 'Signature energy',
  'Ink|Soft tint': 'Warm contrast', 'Ink|Secondary': 'Monochrome depth',
  'Ink|Hairline': 'Muted detail', 'Yellow|Soft tint': 'Sunlit blend',
  'Yellow|Secondary': 'Graphic tension', 'Yellow|Hairline': 'Warm structure',
  'Soft tint|Secondary': 'Gentle contrast', 'Soft tint|Hairline': 'Tone on tone',
  'Secondary|Hairline': 'Quiet neutral',
};
export const GRADIENTS = COLORS.flatMap((start, startIndex) =>
  COLORS.filter((_, endIndex) => endIndex !== startIndex).map((end) => ({
    id: `${start.name}-${end.name}`, label: `${start.name} → ${end.name}`,
    colors: [start.hex, end.hex], description: MOODS[`${start.name}|${end.name}`] || 'Colour transition',
  }))
);
export const QUICK_COMBINATIONS = [
  { name: 'Warm welcome', colors: ['#FAFAEF', '#FFE700'] },
  { name: 'Signature yellow', colors: ['#181818', '#FFE700'] },
  { name: 'Golden hour', colors: ['#FBF4C0', '#FFE700'] },
  { name: 'After-hours', colors: ['#181818', '#646464'] },
  { name: 'Ink fade', colors: ['#FAFAEF', '#E2DECC'] },
];
