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
import { TapRecognizer } from 'fngr/tap';
import type { TapEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrTap]',
  standalone: true,
  exportAs: 'fngrTap',
})
export class FngrTapDirective implements OnInit, OnChanges, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: TapRecognizer;

  @Input({ transform: numberAttribute }) tapThreshold?: number;
  @Input({ transform: numberAttribute }) tapInterval?: number;

  @Input() tapRequireFailureOf?: BaseRecognizer<any>;
  @Input() tapAllowSimultaneous?: BaseRecognizer<any>;

  @Output() tap = new EventEmitter<TapEvent>();

  ngOnInit(): void {
    this.recognizer = new TapRecognizer({
      threshold: this.tapThreshold,
      interval: this.tapInterval,
      onTap: (e) => this.tap.emit(e),
    });

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.recognizer) return;

    if (changes['tapRequireFailureOf']?.currentValue) {
      this.recognizer.requireFailureOf(changes['tapRequireFailureOf'].currentValue);
    }
    if (changes['tapAllowSimultaneous']?.currentValue) {
      this.recognizer.allowSimultaneous(changes['tapAllowSimultaneous'].currentValue);
    }
  }

  ngOnDestroy(): void {
    if (!this.recognizer) return;
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
