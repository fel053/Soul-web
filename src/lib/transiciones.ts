// Pase 2 — transiciones entre páginas.
// Los nombres de keyframes viven en src/styles/transiciones.css.
// Idea: la ventana es un aparato que se queda quieto; lo que cambia es la imagen.

const curva = 'cubic-bezier(0.16, 1, 0.3, 1)';

// El contenido de la pantalla: sale breve, entra con calma.
// Hacia adelante sube; hacia atrás baja (como pasar fotos de un rollo).
export const cambioDeImagen = {
  forwards: {
    old: { name: 'pantalla-salir-arriba', duration: '0.22s', easing: 'ease-in', fillMode: 'both' },
    new: { name: 'pantalla-entrar-abajo', duration: '0.55s', delay: '0.16s', easing: curva, fillMode: 'both' },
  },
  backwards: {
    old: { name: 'pantalla-salir-abajo', duration: '0.22s', easing: 'ease-in', fillMode: 'both' },
    new: { name: 'pantalla-entrar-arriba', duration: '0.55s', delay: '0.16s', easing: curva, fillMode: 'both' },
  },
};

// El marco no parpadea: la imagen vieja y la nueva quedan opacas
// y el navegador solo interpola el tamaño si cambia.
const quieto = { name: 'quieto', duration: '0.5s', easing: curva, fillMode: 'both' };
export const marcoQuieto = {
  forwards: { old: quieto, new: quieto },
  backwards: { old: quieto, new: quieto },
};
