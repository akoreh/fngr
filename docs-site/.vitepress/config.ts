import { defineConfig } from 'vitepress';
import { resolve } from 'path';

export default defineConfig({
  title: 'fngr',
  description: 'Modern gesture recognition for the web',
  head: [['link', { rel: 'icon', href: '/favicon.png' }]],
  vite: {
    resolve: {
      alias: {
        'fngr/tap': resolve(__dirname, '../../src/recognizers/tap/index.ts'),
        'fngr/doubletap': resolve(__dirname, '../../src/recognizers/doubletap/index.ts'),
        'fngr/longpress': resolve(__dirname, '../../src/recognizers/longpress/index.ts'),
        'fngr/swipe': resolve(__dirname, '../../src/recognizers/swipe/index.ts'),
        'fngr/pan': resolve(__dirname, '../../src/recognizers/pan/index.ts'),
        'fngr/pinch': resolve(__dirname, '../../src/recognizers/pinch/index.ts'),
        'fngr/rotate': resolve(__dirname, '../../src/recognizers/rotate/index.ts'),
        'fngr/base': resolve(__dirname, '../../src/core/base-recognizer'),
        'fngr': resolve(__dirname, '../../src'),
      },
    },
  },
  themeConfig: {
    nav: [
      { text: 'Getting Started', link: '/getting-started' },
      { text: 'Guides', link: '/guides/state-machine' },
      { text: 'API', link: '/api/tap' },
      { text: 'Angular', link: '/angular/' },
    ],
    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Getting Started', link: '/getting-started' },
        ],
      },
      {
        text: 'Guides',
        items: [
          { text: 'State Machine', link: '/guides/state-machine' },
          { text: 'Arbitration', link: '/guides/arbitration' },
          { text: 'Custom Recognizers', link: '/guides/custom-recognizers' },
        ],
      },
      {
        text: 'API Reference',
        items: [
          { text: 'TapRecognizer', link: '/api/tap' },
          { text: 'DoubleTapRecognizer', link: '/api/doubletap' },
          { text: 'LongPressRecognizer', link: '/api/longpress' },
          { text: 'SwipeRecognizer', link: '/api/swipe' },
          { text: 'PanRecognizer', link: '/api/pan' },
          { text: 'PinchRecognizer', link: '/api/pinch' },
          { text: 'RotateRecognizer', link: '/api/rotate' },
          { text: 'Manager', link: '/api/manager' },
          { text: 'BaseRecognizer', link: '/api/base-recognizer' },
          { text: 'Arbitrator', link: '/api/arbitrator' },
          { text: 'PointerTracker', link: '/api/pointer-tracker' },
          { text: 'Types', link: '/api/types' },
        ],
      },
      {
        text: 'Angular',
        items: [
          { text: 'Overview', link: '/angular/' },
          { text: 'FngrDirective', link: '/angular/fngr' },
          { text: 'FngrTapDirective', link: '/angular/tap' },
          { text: 'FngrDoubleTapDirective', link: '/angular/doubletap' },
          { text: 'FngrLongPressDirective', link: '/angular/longpress' },
          { text: 'FngrSwipeDirective', link: '/angular/swipe' },
          { text: 'FngrPanDirective', link: '/angular/pan' },
          { text: 'FngrPinchDirective', link: '/angular/pinch' },
          { text: 'FngrRotateDirective', link: '/angular/rotate' },
        ],
      },
      {
        text: 'Contributing',
        items: [
          { text: 'Contributing', link: '/contributing' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/akoreh/fngr' },
    ],
  },
});
