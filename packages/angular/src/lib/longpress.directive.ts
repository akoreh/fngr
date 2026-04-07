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
import { LongPressRecognizer } from 'fngr/longpress';
import type { LongPressEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrLongPress]',
  standalone: true,
  exportAs: 'fngrLongPress',
})
export class FngrLongPressDirective implements OnInit, OnChanges, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: LongPressRecognizer;

  @Input({ transform: numberAttribute }) longpressThreshold?: number;
  @Input({ transform: numberAttribute }) longpressDuration?: number;

  @Input() longpressRequireFailureOf?: BaseRecognizer<any>;
  @Input() longpressAllowSimultaneous?: BaseRecognizer<any>;

  @Output() longpress = new EventEmitter<LongPressEvent>();
  @Output() longpressup = new EventEmitter<LongPressEvent>();

  ngOnInit(): void {
    this.recognizer = new LongPressRecognizer({
      threshold: this.longpressThreshold,
      duration: this.longpressDuration,
      onLongpress: (e) => this.longpress.emit(e),
      onLongpressup: (e) => this.longpressup.emit(e),
    });

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.recognizer) return;

    if (changes['longpressRequireFailureOf']?.currentValue) {
      this.recognizer.requireFailureOf(changes['longpressRequireFailureOf'].currentValue);
    }
    if (changes['longpressAllowSimultaneous']?.currentValue) {
      this.recognizer.allowSimultaneous(changes['longpressAllowSimultaneous'].currentValue);
    }
  }

  ngOnDestroy(): void {
    if (!this.recognizer) return;
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
