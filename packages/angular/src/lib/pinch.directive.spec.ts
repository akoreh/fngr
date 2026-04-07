import { Component, ViewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrPinchDirective } from './pinch.directive';
import { fire } from './testing/pointer-helpers';
import type { PinchEvent } from 'fngr';

@Component({
  template: `<div fngr fngrPinch (pinchstart)="onStart($event)" (pinchmove)="onMove($event)" (pinchend)="onEnd($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrPinchDirective],
})
class PinchHostComponent {
  @ViewChild(FngrPinchDirective) directive!: FngrPinchDirective;
  startEvent?: PinchEvent;
  moveEvent?: PinchEvent;
  endEvent?: PinchEvent;
  onStart(e: PinchEvent): void {
    this.startEvent = e;
  }
  onMove(e: PinchEvent): void {
    this.moveEvent = e;
  }
  onEnd(e: PinchEvent): void {
    this.endEvent = e;
  }
}

describe('FngrPinchDirective', () => {
  it('should emit pinchstart, pinchmove, pinchend lifecycle', () => {
    const fixture = TestBed.createComponent(PinchHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // Two pointers down
    fire(el, 'pointerdown', { pointerId: 1, clientX: 100, clientY: 100, isPrimary: true });
    fire(el, 'pointerdown', { pointerId: 2, clientX: 200, clientY: 100, isPrimary: false });

    // Spread apart (pinch out)
    fire(el, 'pointermove', { pointerId: 1, clientX: 50, clientY: 100, isPrimary: true });
    fire(el, 'pointermove', { pointerId: 2, clientX: 250, clientY: 100, isPrimary: false });

    // Release one pointer
    fire(el, 'pointerup', { pointerId: 2, clientX: 250, clientY: 100, isPrimary: false });

    expect(fixture.componentInstance.startEvent).toBeDefined();
    expect(fixture.componentInstance.startEvent!.type).toBe('pinchstart');
    expect(fixture.componentInstance.moveEvent).toBeDefined();
    expect(fixture.componentInstance.moveEvent!.type).toBe('pinchmove');
    expect(fixture.componentInstance.endEvent).toBeDefined();
    expect(fixture.componentInstance.endEvent!.type).toBe('pinchend');
  });

  it('should remove recognizer on destroy', () => {
    const fixture = TestBed.createComponent(PinchHostComponent);
    fixture.detectChanges();

    const fngrEl = fixture.debugElement.query(
      (de) => de.nativeElement.tagName === 'DIV',
    );
    const fngrDirective = fngrEl.injector.get(FngrDirective);
    expect(fngrDirective.managerRef.recognizerCount).toBe(1);

    fixture.destroy();
    expect(fngrDirective.managerRef.recognizerCount).toBe(0);
  });
});
