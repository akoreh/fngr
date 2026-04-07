# Angular

`fngr-angular` provides standalone Angular directives for every fngr gesture. Each directive wraps a core recognizer with Angular-native inputs, outputs, and template-ref-based arbitration.

## Install

```sh
npm install fngr fngr-angular
```

Requires Angular 16+ and fngr ^1.0.0.

## Quick Start

Add the `fngr` parent directive to any element, then attach gesture directives:

```ts
import { Component } from '@angular/core';
import { FngrDirective, FngrTapDirective } from 'fngr-angular';
import type { TapEvent } from 'fngr';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [FngrDirective, FngrTapDirective],
  template: `<button fngr fngrTap (tap)="onTap($event)">Tap me</button>`,
})
export class ExampleComponent {
  onTap(e: TapEvent) {
    console.log('tapped at', e.pointers[0].clientX);
  }
}
```

## How It Works

The `fngr` directive creates a [Manager](/api/manager) on the host element — attaching pointer-event listeners and setting `touch-action: none`. Gesture directives inject it via Angular DI to share a single Manager.

Each gesture directive:

1. Injects `FngrDirective` from the host element
2. Creates a recognizer in `ngOnInit` with options from bound inputs
3. Registers the recognizer with the shared Manager
4. Emits gesture events through `@Output()` EventEmitters
5. Removes the recognizer and cleans up in `ngOnDestroy`

If `fngr` is missing from the element, Angular throws a DI error at runtime.

## Multiple Gestures

Stack gesture directives on one element. They all share the same Manager:

```html
<div fngr fngrTap (tap)="onTap($event)" fngrLongPress (longpress)="onHold($event)">Tap or hold</div>
```

## Arbitration

Wire [arbitration](/guides/arbitration) between gestures using template refs.

### Tap vs Double Tap

Tap waits for double tap to fail before firing:

```html
<div
  fngr
  fngrDoubleTap
  #dtap="fngrDoubleTap"
  (doubletap)="onDouble($event)"
  fngrTap
  [tapRequireFailureOf]="dtap.recognizer"
  (tap)="onTap($event)"
>
  Tap or double-tap
</div>
```

### Simultaneous Pinch + Rotate

```html
<div
  fngr
  fngrPinch
  #pinchRef="fngrPinch"
  [pinchAllowSimultaneous]="rotateRef.recognizer"
  (pinchmove)="onPinch($event)"
  fngrRotate
  #rotateRef="fngrRotate"
  [rotateAllowSimultaneous]="pinchRef.recognizer"
  (rotatemove)="onRotate($event)"
>
  Pinch and rotate
</div>
```

Every gesture directive exports itself via `exportAs` — use `#ref="fngrXxx"` to get a template reference, then pass `ref.recognizer` to arbitration inputs on other directives.

## Directives

| Directive                | Page                                  |
| ------------------------ | ------------------------------------- |
| `FngrDirective`          | [FngrDirective](./fngr)               |
| `FngrTapDirective`       | [FngrTapDirective](./tap)             |
| `FngrDoubleTapDirective` | [FngrDoubleTapDirective](./doubletap) |
| `FngrLongPressDirective` | [FngrLongPressDirective](./longpress) |
| `FngrSwipeDirective`     | [FngrSwipeDirective](./swipe)         |
| `FngrPanDirective`       | [FngrPanDirective](./pan)             |
| `FngrPinchDirective`     | [FngrPinchDirective](./pinch)         |
| `FngrRotateDirective`    | [FngrRotateDirective](./rotate)       |
