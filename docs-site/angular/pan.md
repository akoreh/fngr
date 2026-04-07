# FngrPanDirective

Wraps [PanRecognizer](/api/pan). Recognizes a single-finger drag gesture with a continuous lifecycle.

## Import

```ts
import { FngrDirective, FngrPanDirective } from 'fngr-angular';
```

## Usage

```html
<div fngr fngrPan (panstart)="onStart($event)" (panmove)="onMove($event)" (panend)="onEnd($event)">
  Drag me
</div>
```

With options:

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
  Drag horizontally
</div>
```

## Selector

`[fngrPan]`

## exportAs

`fngrPan`

## Inputs

| Input                  | Type              | Default | Description                                             |
| ---------------------- | ----------------- | ------- | ------------------------------------------------------- |
| `panThreshold`         | `number`          | `10`    | Min distance in px before recognition starts.           |
| `panDirection`         | `DirectionFilter` | `'all'` | Restrict to `'all'`, `'horizontal'`, or `'vertical'`.   |
| `panRequireFailureOf`  | `BaseRecognizer`  | --      | Defer recognition until another recognizer fails.       |
| `panAllowSimultaneous` | `BaseRecognizer`  | --      | Allow simultaneous recognition with another recognizer. |

## Outputs

| Output      | Type       | Description                                               |
| ----------- | ---------- | --------------------------------------------------------- |
| `panstart`  | `PanEvent` | Emitted when the pan begins (movement exceeds threshold). |
| `panmove`   | `PanEvent` | Emitted on each pointer move after the pan has started.   |
| `panend`    | `PanEvent` | Emitted when the pointer lifts after a recognized pan.    |
| `pancancel` | `PanEvent` | Emitted when the pointer is cancelled during a pan.       |

See [PanEvent](/api/pan#panevent) for the event shape.
