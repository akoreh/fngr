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
import { RotateRecognizer } from 'fngr/rotate';
import type { RotateEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrRotate]',
  standalone: true,
  exportAs: 'fngrRotate',
})
export class FngrRotateDirective implements OnInit, OnChanges, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: RotateRecognizer;

  @Input({ transform: numberAttribute }) rotateThreshold?: number;

  @Input() rotateRequireFailureOf?: BaseRecognizer<any>;
  @Input() rotateAllowSimultaneous?: BaseRecognizer<any>;

  @Output() rotatestart = new EventEmitter<RotateEvent>();
  @Output() rotatemove = new EventEmitter<RotateEvent>();
  @Output() rotateend = new EventEmitter<RotateEvent>();
  @Output() rotatecancel = new EventEmitter<RotateEvent>();

  ngOnInit(): void {
    this.recognizer = new RotateRecognizer({
      threshold: this.rotateThreshold,
      onRotatestart: (e) => this.rotatestart.emit(e),
      onRotatemove: (e) => this.rotatemove.emit(e),
      onRotateend: (e) => this.rotateend.emit(e),
      onRotatecancel: (e) => this.rotatecancel.emit(e),
    });

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.recognizer) return;

    if (changes['rotateRequireFailureOf']?.currentValue) {
      this.recognizer.requireFailureOf(changes['rotateRequireFailureOf'].currentValue);
    }
    if (changes['rotateAllowSimultaneous']?.currentValue) {
      this.recognizer.allowSimultaneous(changes['rotateAllowSimultaneous'].currentValue);
    }
  }

  ngOnDestroy(): void {
    if (!this.recognizer) return;
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
