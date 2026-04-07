import { Directive, ElementRef, OnDestroy, inject } from '@angular/core';
import { Manager } from 'fngr';

@Directive({
  selector: '[fngr]',
  standalone: true,
  exportAs: 'fngr',
})
export class FngrDirective implements OnDestroy {
  private manager: Manager;

  constructor() {
    const el: Element = inject(ElementRef).nativeElement;
    this.manager = new Manager(el);
  }

  get managerRef(): Manager {
    return this.manager;
  }

  ngOnDestroy(): void {
    this.manager.destroy();
  }
}
