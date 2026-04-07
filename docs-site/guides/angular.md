# Angular

`fngr-angular` provides standalone directives for every fngr gesture. Install it alongside the core library:

```sh
npm install fngr fngr-angular
```

## Basic Usage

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

The `fngr` directive creates a [Manager](/api/manager) on the element. Gesture directives inject it via Angular DI to share a single set of pointer-event listeners.

## Directives

| Directive                | Selector          | Inputs                                              | Outputs                                                  |
| ------------------------ | ----------------- | --------------------------------------------------- | -------------------------------------------------------- |
| `FngrDirective`          | `[fngr]`          | --                                                  | --                                                       |
| `FngrTapDirective`       | `[fngrTap]`       | `tapThreshold`, `tapInterval`                       | `tap`                                                    |
| `FngrDoubleTapDirective` | `[fngrDoubleTap]` | `doubletapThreshold`, `doubletapInterval`           | `doubletap`                                              |
| `FngrLongPressDirective` | `[fngrLongPress]` | `longpressThreshold`, `longpressDuration`           | `longpress`, `longpressup`                               |
| `FngrSwipeDirective`     | `[fngrSwipe]`     | `swipeThreshold`, `swipeVelocity`, `swipeDirection` | `swipe`                                                  |
| `FngrPanDirective`       | `[fngrPan]`       | `panThreshold`, `panDirection`                      | `panstart`, `panmove`, `panend`, `pancancel`             |
| `FngrPinchDirective`     | `[fngrPinch]`     | `pinchThreshold`                                    | `pinchstart`, `pinchmove`, `pinchend`, `pinchcancel`     |
| `FngrRotateDirective`    | `[fngrRotate]`    | `rotateThreshold`                                   | `rotatestart`, `rotatemove`, `rotateend`, `rotatecancel` |

All directives are standalone -- import only what you use.

## Options via Inputs

Pass gesture options as directive inputs:

```html
<div
  fngr
  fngrPan
  [panThreshold]="15"
  [panDirection]="'horizontal'"
  (panstart)="onStart($event)"
  (panmove)="onMove($event)"
  (panend)="onEnd($event)"
>
  Drag me
</div>
```

```html
<div fngr fngrSwipe [swipeDirection]="'vertical'" [swipeVelocity]="0.5" (swipe)="onSwipe($event)">
  Swipe vertically
</div>
```

## Multiple Gestures

Stack multiple gesture directives on the same element. They share a single Manager:

```html
<div fngr fngrTap (tap)="onTap($event)" fngrLongPress (longpress)="onHold($event)">Tap or hold</div>
```

## Arbitration

Use template refs and directive inputs to wire [arbitration](/guides/arbitration) between gestures.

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

The `#dtap="fngrDoubleTap"` creates a template reference to the double tap directive. `dtap.recognizer` passes the underlying recognizer instance to the tap directive's arbitration input.

### Simultaneous Pinch + Rotate

Allow pinch and rotate to fire at the same time:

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

## How It Works

Each gesture directive:

1. Injects the `FngrDirective` from the host element (Angular throws if `fngr` is missing)
2. Creates a recognizer instance in `ngOnInit` with options from bound inputs
3. Registers the recognizer with the shared Manager
4. Emits gesture events through Angular `@Output()` EventEmitters
5. Removes the recognizer and cleans up in `ngOnDestroy`

The `fngr` parent directive owns the Manager. When it is destroyed (e.g., the element is removed via `*ngIf`), the Manager is destroyed automatically, removing all pointer-event listeners and restoring `touch-action`.

## Requirements

- Angular 16+
- fngr ^1.0.0
