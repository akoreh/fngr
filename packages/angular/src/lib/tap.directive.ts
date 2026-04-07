import {
  Directive,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { TapRecognizer } from 'fngr/tap';
import type { TapEvent, BaseRecognizer } from 'fngr';
import { FngrDirective } from './fngr.directive';

@Directive({
  selector: '[fngrTap]',
  standalone: true,
  exportAs: 'fngrTap',
})
export class FngrTapDirective implements OnInit, OnDestroy {
  private fngr = inject(FngrDirective);
  recognizer!: TapRecognizer;

  @Input() tapThreshold?: number;
  @Input() tapInterval?: number;

  @Input() tapRequireFailureOf?: BaseRecognizer<any>;
  @Input() tapAllowSimultaneous?: BaseRecognizer<any>;

  @Output() tap = new EventEmitter<TapEvent>();

  ngOnInit(): void {
    this.recognizer = new TapRecognizer({
      threshold: this.tapThreshold,
      interval: this.tapInterval,
      onTap: (e) => this.tap.emit(e),
    });

    if (this.tapRequireFailureOf) {
      this.recognizer.requireFailureOf(this.tapRequireFailureOf);
    }
    if (this.tapAllowSimultaneous) {
      this.recognizer.allowSimultaneous(this.tapAllowSimultaneous);
    }

    this.fngr.managerRef.add(this.recognizer);
  }

  ngOnDestroy(): void {
    this.fngr.managerRef.remove(this.recognizer);
    this.recognizer.destroy();
  }
}
