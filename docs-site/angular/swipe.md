# FngrSwipeDirective

Wraps [SwipeRecognizer](/api/swipe). Recognizes a single-finger directional flick.

## Import

```ts
import { FngrDirective, FngrSwipeDirective } from 'fngr-angular';
```

## Usage

```html
<div fngr fngrSwipe (swipe)="onSwipe($event)">Swipe me</div>
```

With options:

```html
<div
  fngr
  fngrSwipe
  [swipeThreshold]="50"
  [swipeVelocity]="0.5"
  [swipeDirection]="'horizontal'"
  (swipe)="onSwipe($event)"
>
  Swipe horizontally
</div>
```

## Selector

`[fngrSwipe]`

## exportAs

`fngrSwipe`

## Inputs

| Input                    | Type              | Default | Description                                             |
| ------------------------ | ----------------- | ------- | ------------------------------------------------------- |
| `swipeThreshold`         | `number`          | `30`    | Min distance in px for a swipe to be recognized.        |
| `swipeVelocity`          | `number`          | `0.3`   | Min speed in px/ms for a swipe to be recognized.        |
| `swipeDirection`         | `DirectionFilter` | `'all'` | Restrict to `'all'`, `'horizontal'`, or `'vertical'`.   |
| `swipeRequireFailureOf`  | `BaseRecognizer`  | --      | Defer recognition until another recognizer fails.       |
| `swipeAllowSimultaneous` | `BaseRecognizer`  | --      | Allow simultaneous recognition with another recognizer. |

## Outputs

| Output  | Type         | Description                         |
| ------- | ------------ | ----------------------------------- |
| `swipe` | `SwipeEvent` | Emitted when a swipe is recognized. |

See [SwipeEvent](/api/swipe#swipeevent) for the event shape.
