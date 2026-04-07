# FngrTapDirective

Wraps [TapRecognizer](/api/tap). Recognizes a single-finger tap.

## Import

```ts
import { FngrDirective, FngrTapDirective } from 'fngr-angular';
```

## Usage

```html
<div fngr fngrTap (tap)="onTap($event)">Tap me</div>
```

With options:

```html
<div fngr fngrTap [tapThreshold]="15" [tapInterval]="300" (tap)="onTap($event)">Tap me</div>
```

## Selector

`[fngrTap]`

## exportAs

`fngrTap`

## Inputs

| Input                  | Type             | Default | Description                                             |
| ---------------------- | ---------------- | ------- | ------------------------------------------------------- |
| `tapThreshold`         | `number`         | `10`    | Max pointer movement in px before the gesture fails.    |
| `tapInterval`          | `number`         | `250`   | Max duration in ms from pointer down to pointer up.     |
| `tapRequireFailureOf`  | `BaseRecognizer` | --      | Defer recognition until another recognizer fails.       |
| `tapAllowSimultaneous` | `BaseRecognizer` | --      | Allow simultaneous recognition with another recognizer. |

## Outputs

| Output | Type       | Description                       |
| ------ | ---------- | --------------------------------- |
| `tap`  | `TapEvent` | Emitted when a tap is recognized. |

See [TapEvent](/api/tap#tapevent) for the event shape.
