import { Component, ViewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrRotateDirective } from './rotate.directive';
import { fire } from './testing/pointer-helpers';
import type { RotateEvent } from 'fngr';

@Component({
  template: `<div fngr fngrRotate (rotatestart)="onStart($event)" (rotatemove)="onMove($event)" (rotateend)="onEnd($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrRotateDirective],
})
class RotateHostComponent {
  @ViewChild(FngrRotateDirective) directive!: FngrRotateDirective;
  startEvent?: RotateEvent;
  moveEvent?: RotateEvent;
  endEvent?: RotateEvent;
  onStart(e: RotateEvent): void {
    this.startEvent = e;
  }
  onMove(e: RotateEvent): void {
    this.moveEvent = e;
  }
  onEnd(e: RotateEvent): void {
    this.endEvent = e;
  }
}

@Component({
  template: `<div fngr fngrRotate [rotateThreshold]="10" (rotatestart)="onStart($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrRotateDirective],
})
class RotateThresholdHostComponent {
  startEvent?: RotateEvent;
  onStart(e: RotateEvent): void {
    this.startEvent = e;
  }
}

describe('FngrRotateDirective', () => {
  it('should emit rotatestart, rotatemove, rotateend lifecycle', () => {
    const fixture = TestBed.createComponent(RotateHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // Two pointers down horizontally (angle = 0)
    fire(el, 'pointerdown', { pointerId: 1, clientX: 100, clientY: 100, isPrimary: true });
    fire(el, 'pointerdown', { pointerId: 2, clientX: 200, clientY: 100, isPrimary: false });

    // Rotate pointer 2 clockwise (move it down, changing angle)
    fire(el, 'pointermove', { pointerId: 2, clientX: 150, clientY: 200, isPrimary: false });

    // Continue rotation
    fire(el, 'pointermove', { pointerId: 2, clientX: 100, clientY: 250, isPrimary: false });

    // Release one pointer
    fire(el, 'pointerup', { pointerId: 2, clientX: 100, clientY: 250, isPrimary: false });

    expect(fixture.componentInstance.startEvent).toBeDefined();
    expect(fixture.componentInstance.startEvent!.type).toBe('rotatestart');
    expect(fixture.componentInstance.moveEvent).toBeDefined();
    expect(fixture.componentInstance.moveEvent!.type).toBe('rotatemove');
    expect(fixture.componentInstance.endEvent).toBeDefined();
    expect(fixture.componentInstance.endEvent!.type).toBe('rotateend');
  });

  it('should forward threshold option to the recognizer', () => {
    const fixture = TestBed.createComponent(RotateThresholdHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // Two pointers down horizontally: angle = atan2(0, 100) = 0°
    fire(el, 'pointerdown', { pointerId: 1, clientX: 100, clientY: 100, isPrimary: true });
    fire(el, 'pointerdown', { pointerId: 2, clientX: 200, clientY: 100, isPrimary: false });

    // Small rotation: pointer 2 to (200, 110) → angle ≈ 5.7° (< threshold 10°)
    fire(el, 'pointermove', { pointerId: 2, clientX: 200, clientY: 110, isPrimary: false });

    expect(fixture.componentInstance.startEvent).toBeUndefined();

    // Larger rotation: pointer 2 to (200, 140) → angle ≈ 21.8° cumulative > threshold 10°
    fire(el, 'pointermove', { pointerId: 2, clientX: 200, clientY: 140, isPrimary: false });

    expect(fixture.componentInstance.startEvent).toBeDefined();
    expect(fixture.componentInstance.startEvent!.type).toBe('rotatestart');
  });

  it('should remove recognizer on destroy', () => {
    const fixture = TestBed.createComponent(RotateHostComponent);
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
