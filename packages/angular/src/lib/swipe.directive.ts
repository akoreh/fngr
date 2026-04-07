import {
  Directive,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { SwipeRecognizer } from 'fngr/swipe';
import type { SwipeEvent, BaseRecognizer, DirectionFilter } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrSwipe]',
  standalone: true,
  exportAs: 'fngrSwipe',
})
export class FngrSwipeDirective implements OnInit, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: SwipeRecognizer;

  @Input() swipeThreshold?: number;
  @Input() swipeVelocity?: number;
  @Input() swipeDirection?: DirectionFilter;

  @Input() swipeRequireFailureOf?: BaseRecognizer<any>;
  @Input() swipeAllowSimultaneous?: BaseRecognizer<any>;

  @Output() swipe = new EventEmitter<SwipeEvent>();

  ngOnInit(): void {
    this.recognizer = new SwipeRecognizer({
      threshold: this.swipeThreshold,
      velocity: this.swipeVelocity,
      direction: this.swipeDirection,
      onSwipe: (e) => this.swipe.emit(e),
    });

    if (this.swipeRequireFailureOf) {
      this.recognizer.requireFailureOf(this.swipeRequireFailureOf);
    }
    if (this.swipeAllowSimultaneous) {
      this.recognizer.allowSimultaneous(this.swipeAllowSimultaneous);
    }

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnDestroy(): void {
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
