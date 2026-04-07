import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrTapDirective } from './tap.directive';
import { fire } from './testing/pointer-helpers';
import type { TapEvent } from 'fngr';

@Component({
  template: `<div fngr fngrTap (tap)="onTap($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrTapDirective],
})
class TapHostComponent {
  lastEvent?: TapEvent;
  onTap(e: TapEvent): void {
    this.lastEvent = e;
  }
}

@Component({
  template: `<div fngr fngrTap [tapThreshold]="5" (tap)="onTap($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrTapDirective],
})
class TapOptionsHostComponent {
  lastEvent?: TapEvent;
  onTap(e: TapEvent): void {
    this.lastEvent = e;
  }
}

@Component({
  template: `<div fngrTap></div>`,
  standalone: true,
  imports: [FngrTapDirective],
})
class MissingFngrHostComponent {}

describe('FngrTapDirective', () => {
  it('should emit tap on pointerdown + pointerup', () => {
    const fixture = TestBed.createComponent(TapHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    fire(el, 'pointerdown', { clientX: 10, clientY: 10 });
    fire(el, 'pointerup', { clientX: 10, clientY: 10 });

    expect(fixture.componentInstance.lastEvent).toBeDefined();
    expect(fixture.componentInstance.lastEvent!.type).toBe('tap');
  });

  it('should forward threshold option to recognizer', () => {
    const fixture = TestBed.createComponent(TapOptionsHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // Move 4px — within custom threshold of 5, should still tap
    fire(el, 'pointerdown', { clientX: 0, clientY: 0 });
    fire(el, 'pointermove', { clientX: 4, clientY: 0 });
    fire(el, 'pointerup', { clientX: 4, clientY: 0 });

    expect(fixture.componentInstance.lastEvent).toBeDefined();
    expect(fixture.componentInstance.lastEvent!.type).toBe('tap');

    // Reset and try 6px — exceeds threshold, should NOT tap
    fixture.componentInstance.lastEvent = undefined;

    fire(el, 'pointerdown', { clientX: 0, clientY: 0 });
    fire(el, 'pointermove', { clientX: 6, clientY: 0 });
    fire(el, 'pointerup', { clientX: 6, clientY: 0 });

    expect(fixture.componentInstance.lastEvent).toBeUndefined();
  });

  it('should remove recognizer on destroy', () => {
    const fixture = TestBed.createComponent(TapHostComponent);
    fixture.detectChanges();

    const fngrEl = fixture.debugElement.query(
      (de) => de.nativeElement.tagName === 'DIV',
    );
    const fngrDirective = fngrEl.injector.get(FngrDirective);
    expect(fngrDirective.managerRef.recognizerCount).toBe(1);

    fixture.destroy();
    expect(fngrDirective.managerRef.recognizerCount).toBe(0);
  });

  it('should throw when fngr directive is missing', () => {
    expect(() => {
      const fixture = TestBed.createComponent(MissingFngrHostComponent);
      fixture.detectChanges();
    }).toThrow();
  });

  it('should not crash when destroyed before ngOnInit', () => {
    const fixture = TestBed.createComponent(TapHostComponent);
    // Destroy WITHOUT calling detectChanges — ngOnInit never runs, recognizer is undefined
    expect(() => fixture.destroy()).not.toThrow();
  });
});
