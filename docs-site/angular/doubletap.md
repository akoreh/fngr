# FngrDoubleTapDirective

Wraps [DoubleTapRecognizer](/api/doubletap). Recognizes two consecutive taps within an interval.

## Import

```ts
import { FngrDirective, FngrDoubleTapDirective } from 'fngr-angular';
```

## Usage

```html
<div fngr fngrDoubleTap (doubletap)="onDoubleTap($event)">Double-tap me</div>
```

With options:

```html
<div
  fngr
  fngrDoubleTap
  [doubletapThreshold]="15"
  [doubletapInterval]="400"
  (doubletap)="onDoubleTap($event)"
>
  Double-tap me
</div>
```

## Selector

`[fngrDoubleTap]`

## exportAs

`fngrDoubleTap`

## Inputs

| Input                        | Type             | Default | Description                                             |
| ---------------------------- | ---------------- | ------- | ------------------------------------------------------- |
| `doubletapThreshold`         | `number`         | `10`    | Max distance in px between the two taps.                |
| `doubletapInterval`          | `number`         | `300`   | Max time in ms between the first and second tap.        |
| `doubletapRequireFailureOf`  | `BaseRecognizer` | --      | Defer recognition until another recognizer fails.       |
| `doubletapAllowSimultaneous` | `BaseRecognizer` | --      | Allow simultaneous recognition with another recognizer. |

## Outputs

| Output      | Type             | Description                              |
| ----------- | ---------------- | ---------------------------------------- |
| `doubletap` | `DoubleTapEvent` | Emitted when a double tap is recognized. |

See [DoubleTapEvent](/api/doubletap#doubletapevent) for the event shape.
