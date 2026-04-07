import {
  Directive,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  inject,
  numberAttribute,
} from '@angular/core';
import { SwipeRecognizer } from 'fngr/swipe';
import type { SwipeEvent, BaseRecognizer, DirectionFilter } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrSwipe]',
  standalone: true,
  exportAs: 'fngrSwipe',
})
export class FngrSwipeDirective implements OnInit, OnChanges, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: SwipeRecognizer;

  @Input({ transform: numberAttribute }) swipeThreshold?: number;
  @Input({ transform: numberAttribute }) swipeVelocity?: number;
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

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.recognizer) return;

    if (changes['swipeRequireFailureOf']?.currentValue) {
      this.recognizer.requireFailureOf(changes['swipeRequireFailureOf'].currentValue);
    }
    if (changes['swipeAllowSimultaneous']?.currentValue) {
      this.recognizer.allowSimultaneous(changes['swipeAllowSimultaneous'].currentValue);
    }
  }

  ngOnDestroy(): void {
    if (!this.recognizer) return;
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
