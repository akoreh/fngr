import { Component, ViewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrPanDirective } from './pan.directive';
import { fire } from './testing/pointer-helpers';
import type { PanEvent } from 'fngr';

@Component({
  template: `<div fngr fngrPan (panstart)="onPanStart($event)" (panmove)="onPanMove($event)" (panend)="onPanEnd($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrPanDirective],
})
class PanHostComponent {
  @ViewChild(FngrPanDirective) directive!: FngrPanDirective;
  startEvent?: PanEvent;
  moveEvent?: PanEvent;
  endEvent?: PanEvent;
  onPanStart(e: PanEvent): void {
    this.startEvent = e;
  }
  onPanMove(e: PanEvent): void {
    this.moveEvent = e;
  }
  onPanEnd(e: PanEvent): void {
    this.endEvent = e;
  }
}

@Component({
  template: `<div fngr fngrPan [panDirection]="'horizontal'" (panstart)="onPanStart($event)"></div>`,
  standalone: true,
  imports: [FngrDirective, FngrPanDirective],
})
class PanHorizontalHostComponent {
  startEvent?: PanEvent;
  onPanStart(e: PanEvent): void {
    this.startEvent = e;
  }
}

describe('FngrPanDirective', () => {
  it('should emit panstart, panmove, panend lifecycle', () => {
    const fixture = TestBed.createComponent(PanHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    fire(el, 'pointerdown', { clientX: 0, clientY: 0 });
    // Move beyond default threshold (10px)
    fire(el, 'pointermove', { clientX: 20, clientY: 0 });
    // Additional move
    fire(el, 'pointermove', { clientX: 40, clientY: 0 });
    fire(el, 'pointerup', { clientX: 40, clientY: 0 });

    expect(fixture.componentInstance.startEvent).toBeDefined();
    expect(fixture.componentInstance.startEvent!.type).toBe('panstart');
    expect(fixture.componentInstance.moveEvent).toBeDefined();
    expect(fixture.componentInstance.moveEvent!.type).toBe('panmove');
    expect(fixture.componentInstance.endEvent).toBeDefined();
    expect(fixture.componentInstance.endEvent!.type).toBe('panend');
  });

  it('should not trigger horizontal pan on vertical-only drag', () => {
    const fixture = TestBed.createComponent(PanHorizontalHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('div') as HTMLElement;

    fire(el, 'pointerdown', { clientX: 0, clientY: 0 });
    fire(el, 'pointermove', { clientX: 0, clientY: 50 });
    fire(el, 'pointerup', { clientX: 0, clientY: 50 });

    expect(fixture.componentInstance.startEvent).toBeUndefined();
  });

  it('should remove recognizer on destroy', () => {
    const fixture = TestBed.createComponent(PanHostComponent);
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
