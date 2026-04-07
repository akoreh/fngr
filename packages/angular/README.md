# fngr-angular

Angular directives for [fngr](https://www.npmjs.com/package/fngr) gesture recognition.

## Install

```
npm install fngr fngr-angular
```

## Usage

Add the `fngr` directive to any element, then attach gesture directives:

```html
<div fngr fngrTap (tap)="onTap($event)">Tap me</div>
```

```ts
import { FngrDirective, FngrTapDirective } from 'fngr-angular';

@Component({
  imports: [FngrDirective, FngrTapDirective],
  template: `<div fngr fngrTap (tap)="onTap($event)">Tap me</div>`,
})
export class MyComponent {
  onTap(e: TapEvent) {
    console.log('tapped');
  }
}
```

## Directives

| Directive                | Selector          | Inputs                                              | Outputs                                                  |
| ------------------------ | ----------------- | --------------------------------------------------- | -------------------------------------------------------- |
| `FngrDirective`          | `[fngr]`          | —                                                   | —                                                        |
| `FngrTapDirective`       | `[fngrTap]`       | `tapThreshold`, `tapInterval`                       | `tap`                                                    |
| `FngrDoubleTapDirective` | `[fngrDoubleTap]` | `doubletapThreshold`, `doubletapInterval`           | `doubletap`                                              |
| `FngrLongPressDirective` | `[fngrLongPress]` | `longpressThreshold`, `longpressDuration`           | `longpress`, `longpressup`                               |
| `FngrSwipeDirective`     | `[fngrSwipe]`     | `swipeThreshold`, `swipeVelocity`, `swipeDirection` | `swipe`                                                  |
| `FngrPanDirective`       | `[fngrPan]`       | `panThreshold`, `panDirection`                      | `panstart`, `panmove`, `panend`, `pancancel`             |
| `FngrPinchDirective`     | `[fngrPinch]`     | `pinchThreshold`                                    | `pinchstart`, `pinchmove`, `pinchend`, `pinchcancel`     |
| `FngrRotateDirective`    | `[fngrRotate]`    | `rotateThreshold`                                   | `rotatestart`, `rotatemove`, `rotateend`, `rotatecancel` |

All gesture directives also accept arbitration inputs: `*RequireFailureOf` and `*AllowSimultaneous`.

## Arbitration

Use template refs to wire tap/doubletap arbitration:

```html
<div
  fngr
  fngrDoubleTap
  #dtap="fngrDoubleTap"
  (doubletap)="onDouble($event)"
  fngrTap
  [tapRequireFailureOf]="dtap.recognizer"
  (tap)="onTap($event)"
></div>
```

## Requirements

- Angular 16+
- fngr ^1.0.0

## License

MIT
