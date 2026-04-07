# FngrPinchDirective

Wraps [PinchRecognizer](/api/pinch). Recognizes a two-finger pinch (zoom) gesture with a continuous lifecycle.

## Import

```ts
import { FngrDirective, FngrPinchDirective } from 'fngr-angular';
```

## Usage

```html
<div
  fngr
  fngrPinch
  (pinchstart)="onStart($event)"
  (pinchmove)="onMove($event)"
  (pinchend)="onEnd($event)"
>
  Pinch me
</div>
```

With options:

```html
<div fngr fngrPinch [pinchThreshold]="0.1" (pinchmove)="onPinch($event)">Pinch to zoom</div>
```

## Selector

`[fngrPinch]`

## exportAs

`fngrPinch`

## Inputs

| Input                    | Type             | Default | Description                                             |
| ------------------------ | ---------------- | ------- | ------------------------------------------------------- |
| `pinchThreshold`         | `number`         | `0`     | Min scale change before recognition starts.             |
| `pinchRequireFailureOf`  | `BaseRecognizer` | --      | Defer recognition until another recognizer fails.       |
| `pinchAllowSimultaneous` | `BaseRecognizer` | --      | Allow simultaneous recognition with another recognizer. |

## Outputs

| Output        | Type         | Description                                               |
| ------------- | ------------ | --------------------------------------------------------- |
| `pinchstart`  | `PinchEvent` | Emitted when the pinch begins.                            |
| `pinchmove`   | `PinchEvent` | Emitted on each pointer move after the pinch has started. |
| `pinchend`    | `PinchEvent` | Emitted when a pointer lifts after a recognized pinch.    |
| `pinchcancel` | `PinchEvent` | Emitted when a pointer is cancelled during a pinch.       |

See [PinchEvent](/api/pinch#pinchevent) for the event shape.
