export const THEMES = [
  { id: 'rose', label: '原版玫粉', swatch: '#f54fa4' },
  { id: 'neon', label: '荧光绿', swatch: '#1aef83' },
  { id: 'aqua', label: '舒适青黄', swatch: '#20dfca' },
  { id: 'amber', label: '暖橙黄', swatch: '#ff8a28' },
];

// Original Figma paint → neon / aqua / amber.
const paints = {
  f54fa4: ['1aef83', '20dfca', 'ff8a28'],
  f44ea4: ['20e581', '20dfca', 'f68125'],
  ff82c1: ['67f3a0', '65eadb', 'ffae50'],
  ffc0e1: ['b8fbd0', 'baf7ed', 'ffd89c'],
  ac2065: ['087144', '08776e', '963a10'],
  fae9f3: ['e1f8e9', 'dff7f3', 'fff0d7'],
  f8e2ef: ['daf5e5', 'd7f4ee', 'ffe9cf'],
  f7e3f0: ['e0f5e8', 'def6f2', 'ffecd5'],
  f3e3ec: ['deeee5', 'deeeeb', 'f6e8d6'],
  f4e6ee: ['d8eee2', 'dbece9', 'f6e2ca'],
  ebdde8: ['d8e9df', 'dce9e7', 'f0dec7'],
  ffe1f0: ['d2fae2', 'caf6ee', 'ffe4bf'],
  ffe3f2: ['d1f9e2', 'c9f5ee', 'ffe9cc'],
  faa5d1: ['84efac', '86eee2', 'ffc080'],
  fdf0f8: ['effbf4', 'edf9f7', 'fff5e6'],
  fff2f8: ['e7fbef', 'e3f9f5', 'fff0db'],
  fff5fb: ['effbf4', 'effaf7', 'fff6ea'],
  fff9fc: ['f7fcf9', 'f9faf7', 'fffbf1'],
  fffafc: ['f7fcf9', 'f9faf7', 'fffcf5'],
  fffdfd: ['fbfefc', 'fbfcfa', 'fffefa'],
  f1e8ff: ['e4f6fa', 'e3f0f6', 'f9efe3'],
  f1f1f6: ['edf4f0', 'eef4f2', 'f7eee3'],
  fff2bf: ['e8fbb7', 'fff299', 'fff0a1'],
  fff2d4: ['effbce', 'fff4ba', 'fff4bc'],
  ffd96b: ['c7f174', 'fff075', 'ffd351'],
  ffe68a: ['d9f68b', 'fff385', 'ffe377'],
  fffbe3: ['f2fbd7', 'fffbdc', 'fffbe0'],
  fff0ad: ['e6f9ae', 'fff190', 'ffed9d'],
  ffdc7c: ['ccf079', 'fff078', 'ffd85b'],
  fff6d6: ['effad3', 'fff8c6', 'fff4bf'],
  fffbe9: ['f4fbe3', 'fffbe4', 'fff9df'],
  fffae9: ['f4fbe2', 'fffbe3', 'fff8de'],
  ffe4a6: ['e2f7a7', 'fff197', 'ffe981'],
  fff3cb: ['effcd1', 'fff4b4', 'fff0aa'],
  '201420': ['172321', '333333', '2b1d14'],
  '26101f': ['09251a', '102a28', '321c0a'],
  '584858': ['415852', '435856', '5f493a'],
  '695b69': ['506660', '5c5f65', '6b5848'],
  '766976': ['5a6f68', '64696c', '756153'],
  '201325': ['142420', '17302e', '291c13'],
  '4b2c50': ['214c38', '24504c', '543422'],
  '211529': ['11281f', '142b29', '291c13'],
  '291025': ['112d21', '13322e', '331e13'],
  '211024': ['0e211b', '102525', '25170f'],
  '280115': ['09261a', '0a2926', '30190e'],
  '260717': ['10261d', '102827', '2e1b10'],
  '241027': ['132a20', '172e2b', '301d13'],
  '221124': ['13271e', '142a28', '2e1b12'],
  '1c1021': ['101f19', '112321', '21150f'],
  '35243d': ['1c362b', '1e3b38', '3b281b'],
  '4f465b': ['3c574e', '3b5353', '544338'],
  '241b2a': ['182c25', '192f2e', '2d2119'],
};

const colorPattern = /#([\da-f]{6})\b|rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/gi;

export function themePaint(value, theme) {
  const index = THEMES.findIndex(item => item.id === theme) - 1;
  if (index < 0) return value;

  return value.replace(colorPattern, (original, hex, red, green, blue, alpha) => {
    const key = hex?.toLowerCase() ?? [red, green, blue].map(channel => Number(channel).toString(16).padStart(2, '0')).join('');
    const replacement = paints[key]?.[index];
    if (!replacement) return original;
    if (alpha === undefined) return '#' + replacement;
    const channels = replacement.match(/../g).map(channel => parseInt(channel, 16));
    return `rgba(${channels.join(',')},${alpha})`;
  });
}

const svgSources = new Map();

export function applyArtworkTheme(artwork, theme) {
  let active = true;

  artwork.querySelectorAll('[style]').forEach(element => {
    const original = element.dataset.originalPaint ?? element.getAttribute('style');
    element.dataset.originalPaint = original;
    element.setAttribute('style', themePaint(original, theme));
  });

  artwork.querySelectorAll('img[src$=".svg"], img[data-original-svg]').forEach(image => {
    const source = image.dataset.originalSvg ?? image.getAttribute('src');
    image.dataset.originalSvg = source;

    if (theme === 'rose') {
      image.setAttribute('src', source);
      return;
    }
    if (!svgSources.has(source)) {
      svgSources.set(source, fetch(source).then(response => {
        if (!response.ok) throw new Error('Could not load ' + source);
        return response.text();
      }).catch(() => {
        svgSources.delete(source);
        return null;
      }));
    }
    svgSources.get(source).then(svg => {
      if (!active || !svg) return;
      const themed = themePaint(svg, theme);
      image.setAttribute('src', themed === svg ? source : 'data:image/svg+xml,' + encodeURIComponent(themed));
    });
  });

  return () => { active = false; };
}
