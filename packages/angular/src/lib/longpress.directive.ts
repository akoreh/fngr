import {
  Directive,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { LongPressRecognizer } from 'fngr/longpress';
import type { LongPressEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrLongPress]',
  standalone: true,
  exportAs: 'fngrLongPress',
})
export class FngrLongPressDirective implements OnInit, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: LongPressRecognizer;

  @Input() longpressThreshold?: number;
  @Input() longpressDuration?: number;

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

    if (this.longpressRequireFailureOf) {
      this.recognizer.requireFailureOf(this.longpressRequireFailureOf);
    }
    if (this.longpressAllowSimultaneous) {
      this.recognizer.allowSimultaneous(this.longpressAllowSimultaneous);
    }

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnDestroy(): void {
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
