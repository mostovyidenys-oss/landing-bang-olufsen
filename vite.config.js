import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';
import path from 'path';

export default ({ command, isPreview }) => ({
  // адреса на GitHub Pages: https://mostovyidenys-oss.github.io/landing-bang-olufsen/
  // у режимі dev лишаємо '/', бо плагін Pug не працює з іншим base
  base: command === 'build' || isPreview ? '/landing-bang-olufsen/' : '/',
  // картинки завжди окремими файлами (не base64 всередині HTML)
  build: { assetsInlineLimit: 0 },
  plugins: [
    vituum({
      imports: {
        filenamePattern: {
          '+.css': [],
          '+.scss': [],
        },
      },
    }),
    pug({ root: './src' }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
});
