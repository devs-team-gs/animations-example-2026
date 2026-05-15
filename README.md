# Clase: Transiciones y Animaciones CSS

Mini-proyecto modular para enseñar transiciones y animaciones en CSS.

## Estructura

```txt
clase-transiciones-animaciones/
├── index.html
├── css/
│   ├── base.css
│   ├── animations.css
│   └── practice.css
└── js/
    ├── main.js
    ├── examples.js
    └── practice.js
```

## Cómo usarlo

Abrí `index.html` en el navegador.

Si tu navegador bloquea imports de JavaScript por abrir el archivo directamente, levantá un servidor local:

```bash
python -m http.server 8000
```

Luego entrá a:

```txt
http://localhost:8000
```

## Recorrido sugerido de clase

1. **Transiciones clásicas**
   - `transition-property`
   - `transition-duration`
   - `transition-timing-function`
   - `transition-delay`
   - `transform` vs animar propiedades costosas

2. **Timing functions**
   - `linear`
   - `ease`
   - `ease-in`
   - `ease-out`
   - `cubic-bezier`
   - `steps`

3. **Animaciones con `@keyframes`**
   - `animation-name`
   - `animation-duration`
   - `animation-iteration-count`
   - `animation-direction`
   - `animation-fill-mode`
   - `animation-delay`

4. **Patrones avanzados**
   - stagger
   - reveal con `clip-path`
   - skeleton loading
   - hover 3D
   - scroll reveal con `IntersectionObserver`

5. **Práctica**
   - Editar `css/practice.css`
   - Resolver los `TODO`
   - Comparar con las soluciones comentadas al final del archivo

## Archivos principales

- `css/base.css`: layout, colores, grillas, tarjetas, estilos base.
- `css/animations.css`: ejemplos completos para mostrar en clase.
- `css/practice.css`: ejercicios preparados con TODOs.
- `js/examples.js`: controles interactivos de los ejemplos.
- `js/practice.js`: lógica de la práctica, especialmente modal.
