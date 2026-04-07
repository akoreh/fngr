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
import { PanRecognizer } from 'fngr/pan';
import type { PanEvent, BaseRecognizer, DirectionFilter } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrPan]',
  standalone: true,
  exportAs: 'fngrPan',
})
export class FngrPanDirective implements OnInit, OnChanges, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: PanRecognizer;

  @Input({ transform: numberAttribute }) panThreshold?: number;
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

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.recognizer) return;

    if (changes['panRequireFailureOf']?.currentValue) {
      this.recognizer.requireFailureOf(changes['panRequireFailureOf'].currentValue);
    }
    if (changes['panAllowSimultaneous']?.currentValue) {
      this.recognizer.allowSimultaneous(changes['panAllowSimultaneous'].currentValue);
    }
  }

  ngOnDestroy(): void {
    if (!this.recognizer) return;
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
