import {
  Directive,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { RotateRecognizer } from 'fngr/rotate';
import type { RotateEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrRotate]',
  standalone: true,
  exportAs: 'fngrRotate',
})
export class FngrRotateDirective implements OnInit, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: RotateRecognizer;

  @Input() rotateThreshold?: number;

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

    if (this.rotateRequireFailureOf) {
      this.recognizer.requireFailureOf(this.rotateRequireFailureOf);
    }
    if (this.rotateAllowSimultaneous) {
      this.recognizer.allowSimultaneous(this.rotateAllowSimultaneous);
    }

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnDestroy(): void {
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
