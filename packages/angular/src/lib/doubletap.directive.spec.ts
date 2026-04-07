import { Component, ViewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrDoubleTapDirective } from './doubletap.directive';
import { fire } from './testing/pointer-helpers';
import type { DoubleTapEvent } from 'fngr';

@Component({
  template: `<div fngr fngrDoubleTap (doubletap)="onDoubleTap($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrDoubleTapDirective],
})
class DoubleTapHostComponent {
  @ViewChild(FngrDoubleTapDirective) directive!: FngrDoubleTapDirective;
  lastEvent?: DoubleTapEvent;
  onDoubleTap(e: DoubleTapEvent): void {
    this.lastEvent = e;
  }
}

@Component({
  template: `<div fngr fngrDoubleTap [doubletapThreshold]="50" (doubletap)="onDoubleTap($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrDoubleTapDirective],
})
class DoubleTapThresholdHostComponent {
  lastEvent?: DoubleTapEvent;
  onDoubleTap(e: DoubleTapEvent): void {
    this.lastEvent = e;
  }
}

describe('FngrDoubleTapDirective', () => {
  it('should emit doubletap on two quick taps', () => {
    const fixture = TestBed.createComponent(DoubleTapHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // First tap
    fire(el, 'pointerdown', { clientX: 10, clientY: 10 });
    fire(el, 'pointerup', { clientX: 10, clientY: 10 });

    // Second tap
    fire(el, 'pointerdown', { clientX: 10, clientY: 10 });
    fire(el, 'pointerup', { clientX: 10, clientY: 10 });

    expect(fixture.componentInstance.lastEvent).toBeDefined();
    expect(fixture.componentInstance.lastEvent!.type).toBe('doubletap');
  });

  it('should forward threshold option to the recognizer', () => {
    const fixture = TestBed.createComponent(DoubleTapThresholdHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // Two taps 30px apart — exceeds default threshold (10) but within custom threshold (50)
    fire(el, 'pointerdown', { clientX: 10, clientY: 10 });
    fire(el, 'pointerup', { clientX: 10, clientY: 10 });

    fire(el, 'pointerdown', { clientX: 40, clientY: 10 });
    fire(el, 'pointerup', { clientX: 40, clientY: 10 });

    expect(fixture.componentInstance.lastEvent).toBeDefined();
    expect(fixture.componentInstance.lastEvent!.type).toBe('doubletap');
  });

  it('should remove recognizer on destroy', () => {
    const fixture = TestBed.createComponent(DoubleTapHostComponent);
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
