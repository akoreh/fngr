import {
  Directive,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { PanRecognizer } from 'fngr/pan';
import type { PanEvent, BaseRecognizer, DirectionFilter } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrPan]',
  standalone: true,
  exportAs: 'fngrPan',
})
export class FngrPanDirective implements OnInit, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: PanRecognizer;

  @Input() panThreshold?: number;
  @Input() panDirection?: DirectionFilter;

  @Input() panRequireFailureOf?: BaseRecognizer<any>;
  @Input() panAllowSimultaneous?: BaseRecognizer<any>;

  @Output() panstart = new EventEmitter<PanEvent>();
  @Output() panmove = new EventEmitter<PanEvent>();
  @Output() panend = new EventEmitter<PanEvent>();
  @Output() pancancel = new EventEmitter<PanEvent>();

  ngOnInit(): void {
    this.recognizer = new PanRecognizer({
      threshold: this.panThreshold,
      direction: this.panDirection,
      onPanstart: (e) => this.panstart.emit(e),
      onPanmove: (e) => this.panmove.emit(e),
      onPanend: (e) => this.panend.emit(e),
      onPancancel: (e) => this.pancancel.emit(e),
    });

    if (this.panRequireFailureOf) {
      this.recognizer.requireFailureOf(this.panRequireFailureOf);
    }
    if (this.panAllowSimultaneous) {
      this.recognizer.allowSimultaneous(this.panAllowSimultaneous);
    }

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnDestroy(): void {
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
