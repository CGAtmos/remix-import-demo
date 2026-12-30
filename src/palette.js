// Three colors from a pixel landscape.
const colors = Object.freeze({
  sky: '#326BFF',
  mint: '#13AD84',
  plum: '#8C50D9'
});

export function swatch(name) {
  return Object.hasOwn(colors, name) ? colors[name] : null;
}
