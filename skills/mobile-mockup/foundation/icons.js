const ICONS = {
  "left": "<path d=\"m15 5-7 7 7 7\"/>",
  "right": "<path d=\"m9 6 6 6-6 6\"/>",
  "home": "<path d=\"m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z\"/>",
  "check": "<path stroke-width=\"3\" d=\"m4 12 5 5 11-11\"/>",
  "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.3\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.3\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.3\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.3\"/>",
  "expand": "<path d=\"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6\"/>",
  "refresh": "<path d=\"M3.2 10a9 9 0 1 1 1.3 7M3 4v6h6\"/>",
  "swap": "<path d=\"M3 7h17l-4-4m5 14H4l4 4\"/>",
  "sliders": "<path d=\"M4 7h3m4 0h9M4 17h9m4 0h3\"/><circle cx=\"9\" cy=\"7\" r=\"2\"/><circle cx=\"15\" cy=\"17\" r=\"2\"/>",
  "box": "<path d=\"M12 2 2.5 7v10L12 22l9.5-5V7L12 2Zm0 10L2.5 7m9.5 5 9.5-5M12 12v10m4.75-12.5-9.5-5\"/>",
  "close": "<path d=\"m5 5 14 14M5 19 19 5\"/>",
  "minus": "<path d=\"M5 12h14\"/>",
  "plus": "<path d=\"M5 12h14M12 5v14\"/>",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M12 6v6l4 2\"/>",
  "pin": "<path d=\"M20 10c0 5.1-8 12-8 12S4 15.1 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.7\"/>",
  "settings": "<path d=\"m10 2-.7 2.3-2.1.9L5 4.3 2.8 8l1.7 1.9v3.7L2.8 16 5 19.7l2.4-.9 2.1.9L10 22h4l.7-2.3 2.1-.9 2.2.9 2.2-3.7-1.7-2v-4L21.2 8 19 4.3l-2.2.9-2.1-.9L14 2Z\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/>",
  "warning": "<path d=\"M10.27 4 2 18.2C1.25 19.5 2 21 3.7 21h16.6c1.7 0 2.45-1.5 1.7-2.8L13.73 4c-.86-1.6-2.6-1.6-3.46 0Z\"/><path d=\"M12 9v4.5m0 3.2v.15\"/>",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5m0-9v.5\"/>"
}

function ico(n,s=20){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||ICONS.info}</svg>`}
