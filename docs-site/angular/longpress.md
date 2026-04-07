# FngrLongPressDirective

Wraps [LongPressRecognizer](/api/longpress). Recognizes a press-and-hold gesture.

## Import

```ts
import { FngrDirective, FngrLongPressDirective } from 'fngr-angular';
```

## Usage

```html
<div fngr fngrLongPress (longpress)="onHold($event)" (longpressup)="onRelease($event)">Hold me</div>
```

With options:

```html
<div
  fngr
  fngrLongPress
  [longpressThreshold]="5"
  [longpressDuration]="800"
  (longpress)="onHold($event)"
  (longpressup)="onRelease($event)"
>
  Hold me
</div>
```

## Selector

`[fngrLongPress]`

## exportAs

`fngrLongPress`

## Inputs

| Input                        | Type             | Default | Description                                             |
| ---------------------------- | ---------------- | ------- | ------------------------------------------------------- |
| `longpressThreshold`         | `number`         | `10`    | Max pointer movement in px before the gesture fails.    |
| `longpressDuration`          | `number`         | `500`   | Hold time in ms before recognition fires.               |
| `longpressRequireFailureOf`  | `BaseRecognizer` | --      | Defer recognition until another recognizer fails.       |
| `longpressAllowSimultaneous` | `BaseRecognizer` | --      | Allow simultaneous recognition with another recognizer. |

## Outputs

| Output        | Type             | Description                                                     |
| ------------- | ---------------- | --------------------------------------------------------------- |
| `longpress`   | `LongPressEvent` | Emitted when the hold duration is reached (pointer still down). |
| `longpressup` | `LongPressEvent` | Emitted when the pointer lifts after a recognized long press.   |

See [LongPressEvent](/api/longpress#longpressevent) for the event shape.
