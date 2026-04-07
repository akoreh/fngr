import { Component, ViewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrSwipeDirective } from './swipe.directive';
import { fire } from './testing/pointer-helpers';
import type { SwipeEvent } from 'fngr';

@Component({
  template: `<div fngr fngrSwipe (swipe)="onSwipe($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrSwipeDirective],
})
class SwipeHostComponent {
  @ViewChild(FngrSwipeDirective) directive!: FngrSwipeDirective;
  lastEvent?: SwipeEvent;
  onSwipe(e: SwipeEvent): void {
    this.lastEvent = e;
  }
}

@Component({
  template: `<div fngr fngrSwipe [swipeDirection]="'horizontal'" (swipe)="onSwipe($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrSwipeDirective],
})
class SwipeHorizontalHostComponent {
  lastEvent?: SwipeEvent;
  onSwipe(e: SwipeEvent): void {
    this.lastEvent = e;
  }
}

describe('FngrSwipeDirective', () => {
  it('should emit swipe on fast horizontal drag', () => {
    const fixture = TestBed.createComponent(SwipeHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // Fast right swipe: 200px in 40ms = 5 px/ms (well above 0.3 threshold)
    fire(el, 'pointerdown', { clientX: 0, clientY: 0, timeStamp: 0 });
    fire(el, 'pointermove', { clientX: 100, clientY: 0, timeStamp: 20 });
    fire(el, 'pointerup', { clientX: 200, clientY: 0, timeStamp: 40 });

    expect(fixture.componentInstance.lastEvent).toBeDefined();
    expect(fixture.componentInstance.lastEvent!.type).toBe('swipe');
    expect(fixture.componentInstance.lastEvent!.direction).toBe('right');
  });

  it('should forward direction option to the recognizer', () => {
    const fixture = TestBed.createComponent(SwipeHorizontalHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    // Fast vertical swipe — should NOT fire because direction is set to 'horizontal'
    fire(el, 'pointerdown', { clientX: 0, clientY: 0, timeStamp: 0 });
    fire(el, 'pointermove', { clientX: 0, clientY: 100, timeStamp: 20 });
    fire(el, 'pointerup', { clientX: 0, clientY: 200, timeStamp: 40 });

    expect(fixture.componentInstance.lastEvent).toBeUndefined();
  });

  it('should remove recognizer on destroy', () => {
    const fixture = TestBed.createComponent(SwipeHostComponent);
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
