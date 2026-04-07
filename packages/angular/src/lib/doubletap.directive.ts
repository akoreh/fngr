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
import { DoubleTapRecognizer } from 'fngr/doubletap';
import type { DoubleTapEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrDoubleTap]',
  standalone: true,
  exportAs: 'fngrDoubleTap',
})
export class FngrDoubleTapDirective implements OnInit, OnChanges, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: DoubleTapRecognizer;

  @Input({ transform: numberAttribute }) doubletapThreshold?: number;
  @Input({ transform: numberAttribute }) doubletapInterval?: number;

  @Input() doubletapRequireFailureOf?: BaseRecognizer<any>;
  @Input() doubletapAllowSimultaneous?: BaseRecognizer<any>;

  @Output() doubletap = new EventEmitter<DoubleTapEvent>();

  ngOnInit(): void {
    this.recognizer = new DoubleTapRecognizer({
      threshold: this.doubletapThreshold,
      interval: this.doubletapInterval,
      onDoubletap: (e) => this.doubletap.emit(e),
    });

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.recognizer) return;

    if (changes['doubletapRequireFailureOf']?.currentValue) {
      this.recognizer.requireFailureOf(changes['doubletapRequireFailureOf'].currentValue);
    }
    if (changes['doubletapAllowSimultaneous']?.currentValue) {
      this.recognizer.allowSimultaneous(changes['doubletapAllowSimultaneous'].currentValue);
    }
  }

  ngOnDestroy(): void {
    if (!this.recognizer) return;
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
