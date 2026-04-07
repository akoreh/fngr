import { Component, ViewChild } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrLongPressDirective } from './longpress.directive';
import { fire } from './testing/pointer-helpers';
import type { LongPressEvent } from 'fngr';

@Component({
  template: `<div fngr fngrLongPress (longpress)="onLongPress($event)" (longpressup)="onLongPressUp($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrLongPressDirective],
})
class LongPressHostComponent {
  @ViewChild(FngrLongPressDirective) directive!: FngrLongPressDirective;
  pressEvent?: LongPressEvent;
  upEvent?: LongPressEvent;
  onLongPress(e: LongPressEvent): void {
    this.pressEvent = e;
  }
  onLongPressUp(e: LongPressEvent): void {
    this.upEvent = e;
  }
}

@Component({
  template: `<div fngr fngrLongPress [longpressDuration]="200" (longpress)="onLongPress($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrLongPressDirective],
})
class LongPressDurationHostComponent {
  pressEvent?: LongPressEvent;
  onLongPress(e: LongPressEvent): void {
    this.pressEvent = e;
  }
}

describe('FngrLongPressDirective', () => {
  it('should emit longpress after hold and longpressup on release', fakeAsync(() => {
    const fixture = TestBed.createComponent(LongPressHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    fire(el, 'pointerdown', { clientX: 10, clientY: 10 });
    tick(500);

    expect(fixture.componentInstance.pressEvent).toBeDefined();
    expect(fixture.componentInstance.pressEvent!.type).toBe('longpress');

    fire(el, 'pointerup', { clientX: 10, clientY: 10 });

    expect(fixture.componentInstance.upEvent).toBeDefined();
    expect(fixture.componentInstance.upEvent!.type).toBe('longpressup');

    fixture.destroy();
  }));

  it('should forward duration option to the recognizer', fakeAsync(() => {
    const fixture = TestBed.createComponent(LongPressDurationHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    fire(el, 'pointerdown', { clientX: 10, clientY: 10 });
    tick(200);

    // Should fire after 200ms (custom duration), not the default 500ms
    expect(fixture.componentInstance.pressEvent).toBeDefined();
    expect(fixture.componentInstance.pressEvent!.type).toBe('longpress');

    fire(el, 'pointerup', { clientX: 10, clientY: 10 });
    fixture.destroy();
  }));

  it('should remove recognizer on destroy', fakeAsync(() => {
    const fixture = TestBed.createComponent(LongPressHostComponent);
    fixture.detectChanges();

    const fngrEl = fixture.debugElement.query(
      (de) => de.nativeElement.tagName === 'DIV',
    );
    const fngrDirective = fngrEl.injector.get(FngrDirective);
    expect(fngrDirective.managerRef.recognizerCount).toBe(1);

    fixture.destroy();
    expect(fngrDirective.managerRef.recognizerCount).toBe(0);
  }));
});
