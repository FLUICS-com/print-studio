// Tailwind for PRINT Studio: tools/build_css.py builds the CSS from the classes used in
// PRINTStudio.html and writes it into its <style id="tailwind-css"> block.
// FLUICS look: warm greys, FLUICS Yellow as the accent, FLUICS Blue only for links, Hind,
// soft corners like the labels. The "blue" utility classes are mapped to these colours.
module.exports = {
  content: ['./tools/tailwind/.scan.html'],   // PRINTStudio.html without the built CSS (written by build_css.py)
  theme: { extend: {
    fontFamily: { sans: ['Hind', 'system-ui', 'Helvetica', 'Arial', 'sans-serif'] },
    colors: {
      gray: { 50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a8a29e', 500: '#716c6a', 600: '#57534e', 700: '#44403c', 800: '#363332', 900: '#292524' },
      blue: { 50: '#fffbe0', 100: '#fff3a8', 200: '#ece08f', 300: '#e3cf45', 400: '#b8a400', 500: '#363332', 600: '#00809f', 700: '#363332', 800: '#363332' },
    },
    borderRadius: { DEFAULT: '0.375rem', md: '0.5rem', lg: '0.75rem', xl: '1rem' },
  } },
};
