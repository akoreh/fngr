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
import { PinchRecognizer } from 'fngr/pinch';
import type { PinchEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrPinch]',
  standalone: true,
  exportAs: 'fngrPinch',
})
export class FngrPinchDirective implements OnInit, OnChanges, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: PinchRecognizer;

  @Input({ transform: numberAttribute }) pinchThreshold?: number;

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

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.recognizer) return;

    if (changes['pinchRequireFailureOf']?.currentValue) {
      this.recognizer.requireFailureOf(changes['pinchRequireFailureOf'].currentValue);
    }
    if (changes['pinchAllowSimultaneous']?.currentValue) {
      this.recognizer.allowSimultaneous(changes['pinchAllowSimultaneous'].currentValue);
    }
  }

  ngOnDestroy(): void {
    if (!this.recognizer) return;
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
