# FngrRotateDirective

Wraps [RotateRecognizer](/api/rotate). Recognizes a two-finger rotation gesture with a continuous lifecycle.

## Import

```ts
import { FngrDirective, FngrRotateDirective } from 'fngr-angular';
```

## Usage

```html
<div
  fngr
  fngrRotate
  (rotatestart)="onStart($event)"
  (rotatemove)="onMove($event)"
  (rotateend)="onEnd($event)"
>
  Rotate me
</div>
```

With options:

```html
<div fngr fngrRotate [rotateThreshold]="5" (rotatemove)="onRotate($event)">Rotate to transform</div>
```

## Selector

`[fngrRotate]`

## exportAs

`fngrRotate`

## Inputs

| Input                     | Type             | Default | Description                                             |
| ------------------------- | ---------------- | ------- | ------------------------------------------------------- |
| `rotateThreshold`         | `number`         | `0`     | Min rotation in degrees before recognition starts.      |
| `rotateRequireFailureOf`  | `BaseRecognizer` | --      | Defer recognition until another recognizer fails.       |
| `rotateAllowSimultaneous` | `BaseRecognizer` | --      | Allow simultaneous recognition with another recognizer. |

## Outputs

| Output         | Type          | Description                                               |
| -------------- | ------------- | --------------------------------------------------------- |
| `rotatestart`  | `RotateEvent` | Emitted when the rotation begins.                         |
| `rotatemove`   | `RotateEvent` | Emitted on each pointer move after rotation has started.  |
| `rotateend`    | `RotateEvent` | Emitted when a pointer lifts after a recognized rotation. |
| `rotatecancel` | `RotateEvent` | Emitted when a pointer is cancelled during rotation.      |

See [RotateEvent](/api/rotate#rotateevent) for the event shape.
