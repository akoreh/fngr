# FngrDirective

The parent directive that creates and owns a [Manager](/api/manager) on the host element. Required on any element that uses gesture directives.

## Import

```ts
import { FngrDirective } from 'fngr-angular';
```

## Usage

```html
<div fngr fngrTap (tap)="onTap($event)">...</div>
```

The `fngr` directive must be present on any element that uses gesture directives. Without it, Angular throws a DI error at runtime.

## Selector

`[fngr]`

## exportAs

`fngr`

## Behavior

- **On init:** Creates a `Manager` on the host element. This attaches `pointerdown`, `pointermove`, `pointerup`, and `pointercancel` listeners and sets `touch-action: none`.
- **On destroy:** Calls `manager.destroy()`, which removes all event listeners, destroys all registered recognizers, and restores the original `touch-action` value.

## managerRef

```ts
get managerRef(): Manager
```

Returns the underlying `Manager` instance. Gesture directives use this internally to register their recognizers. You generally don't need to access it directly.
