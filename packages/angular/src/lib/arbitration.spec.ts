import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';
import { FngrTapDirective } from './tap.directive';
import { FngrDoubleTapDirective } from './doubletap.directive';
import { FngrPinchDirective } from './pinch.directive';
import { FngrRotateDirective } from './rotate.directive';

@Component({
  template: `
    <div fngr
         fngrDoubleTap #dtap="fngrDoubleTap" (doubletap)="doubleTapped = true"
         fngrTap [tapRequireFailureOf]="dtap.recognizer" (tap)="tapped = true">
    </div>
  `,
  standalone: true,
  imports: [FngrDirective, FngrTapDirective, FngrDoubleTapDirective],
})
class TapDoubleTapComponent {
  tapped = false;
  doubleTapped = false;
}

@Component({
  template: `
    <div fngr
         fngrPinch #pinchRef="fngrPinch" [pinchAllowSimultaneous]="rotateRef.recognizer"
         fngrRotate #rotateRef="fngrRotate" [rotateAllowSimultaneous]="pinchRef.recognizer">
    </div>
  `,
  standalone: true,
  imports: [FngrDirective, FngrPinchDirective, FngrRotateDirective],
})
class SimultaneousComponent {}

describe('Arbitration integration', () => {
  it('tap requireFailureOf doubletap wires correctly', () => {
    const fixture = TestBed.createComponent(TapDoubleTapComponent);
    // First pass initialises directives; second pass resolves template ref bindings
    fixture.changeDetectorRef.detectChanges();
    fixture.changeDetectorRef.detectChanges();

    const div = fixture.debugElement.query(
      (de) => de.nativeElement.tagName === 'DIV',
    );
    const tapDirective = div.injector.get(FngrTapDirective);
    const dtapDirective = div.injector.get(FngrDoubleTapDirective);

    expect(
      tapDirective.recognizer.hasFailureDependency(dtapDirective.recognizer),
    ).toBe(true);
  });

  it('allowSimultaneous wires bidirectionally', () => {
    const fixture = TestBed.createComponent(SimultaneousComponent);
    // First pass initialises directives; second pass resolves template ref bindings
    fixture.changeDetectorRef.detectChanges();
    fixture.changeDetectorRef.detectChanges();

    const div = fixture.debugElement.query(
      (de) => de.nativeElement.tagName === 'DIV',
    );
    const pinchDirective = div.injector.get(FngrPinchDirective);
    const rotateDirective = div.injector.get(FngrRotateDirective);

    expect(
      pinchDirective.recognizer.canRecognizeSimultaneously(
        rotateDirective.recognizer,
      ),
    ).toBe(true);
    expect(
      rotateDirective.recognizer.canRecognizeSimultaneously(
        pinchDirective.recognizer,
      ),
    ).toBe(true);
  });
});
