import {
  Directive,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { PinchRecognizer } from 'fngr/pinch';
import type { PinchEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrPinch]',
  standalone: true,
  exportAs: 'fngrPinch',
})
export class FngrPinchDirective implements OnInit, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: PinchRecognizer;

  @Input() pinchThreshold?: number;

  @Input() pinchRequireFailureOf?: BaseRecognizer<any>;
  @Input() pinchAllowSimultaneous?: BaseRecognizer<any>;

  @Output() pinchstart = new EventEmitter<PinchEvent>();
  @Output() pinchmove = new EventEmitter<PinchEvent>();
  @Output() pinchend = new EventEmitter<PinchEvent>();
  @Output() pinchcancel = new EventEmitter<PinchEvent>();

  ngOnInit(): void {
    this.recognizer = new PinchRecognizer({
      threshold: this.pinchThreshold,
      onPinchstart: (e) => this.pinchstart.emit(e),
      onPinchmove: (e) => this.pinchmove.emit(e),
      onPinchend: (e) => this.pinchend.emit(e),
      onPinchcancel: (e) => this.pinchcancel.emit(e),
    });

    if (this.pinchRequireFailureOf) {
      this.recognizer.requireFailureOf(this.pinchRequireFailureOf);
    }
    if (this.pinchAllowSimultaneous) {
      this.recognizer.allowSimultaneous(this.pinchAllowSimultaneous);
    }

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnDestroy(): void {
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
