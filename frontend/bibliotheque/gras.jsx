// Transforme « un **mot** en gras » en vrai texte gras
export function avecGras(texte = '') {
  return String(texte ?? '')
    .split('**')
    .map((morceau, rang) => (rang % 2 === 1 ? <b key={rang}>{morceau}</b> : morceau))
}
