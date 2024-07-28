function hexToInteger(hex: string): number {
    return parseInt(hex.slice(1), 16); // slice(1) removes the '#' character
}
const rgbToHex = (r: number, g: number, b: number): string => {
    r = Math.max(0, Math.min(255, r));
    g = Math.max(0, Math.min(255, g));
    b = Math.max(0, Math.min(255, b));

    const hexR = r.toString(16).padStart(2, '0');
    const hexG = g.toString(16).padStart(2, '0');
    const hexB = b.toString(16).padStart(2, '0');

    return `#${hexR}${hexG}${hexB}`;
};

export const getRandomColor = (): number => {
    const arr = ['rgb(34 197 94 / 1)','rgb(236 72 153 / 1)','rgb(234 179 8 / 1)','rgb(239 68 68 / 1)','rgb(108 121 131 / 1)','rgb(168 85 247 / 1)','rgb(59 130 246 / 1)','rgb(249 115 22 / 1)'];
    const num = Math.floor(Math.random() * arr.length);
    const randomRgb = arr[num];
    const [r, g, b] = randomRgb.match(/\d+/g)?.slice(0, 3).map(Number) || [0, 0, 0];
    return hexToInteger(rgbToHex(r, g, b));
};