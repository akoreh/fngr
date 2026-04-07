import {
  Directive,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { DoubleTapRecognizer } from 'fngr/doubletap';
import type { DoubleTapEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrDoubleTap]',
  standalone: true,
  exportAs: 'fngrDoubleTap',
})
export class FngrDoubleTapDirective implements OnInit, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: DoubleTapRecognizer;

  @Input() doubletapThreshold?: number;
  @Input() doubletapInterval?: number;

  @Input() doubletapRequireFailureOf?: BaseRecognizer<any>;
  @Input() doubletapAllowSimultaneous?: BaseRecognizer<any>;

  @Output() doubletap = new EventEmitter<DoubleTapEvent>();

  ngOnInit(): void {
    this.recognizer = new DoubleTapRecognizer({
      threshold: this.doubletapThreshold,
      interval: this.doubletapInterval,
      onDoubletap: (e) => this.doubletap.emit(e),
    });

    if (this.doubletapRequireFailureOf) {
      this.recognizer.requireFailureOf(this.doubletapRequireFailureOf);
    }
    if (this.doubletapAllowSimultaneous) {
      this.recognizer.allowSimultaneous(this.doubletapAllowSimultaneous);
    }

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnDestroy(): void {
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
