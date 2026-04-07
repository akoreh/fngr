import { Component } from '@angular/core';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { FngrDirective } from './fngr.directive';

@Component({
  template: `<div fngr></div>`,
  standalone: true,
  imports: [FngrDirective],
})
class TestHostComponent {}

describe('FngrDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('should create a Manager and set touch-action to none', () => {
    const div = fixture.nativeElement.querySelector('div') as HTMLElement;
    expect(div.style.touchAction).toBe('none');
  });

  it('should restore touch-action on destroy', () => {
    const div = fixture.nativeElement.querySelector('div') as HTMLElement;
    expect(div.style.touchAction).toBe('none');
    fixture.destroy();
    // Manager restores the original touch-action value (jsdom returns
    // undefined for unrecognised CSS properties, real browsers return '').
    expect(div.style.touchAction).not.toBe('none');
  });

  it('should expose managerRef', () => {
    const debugEl = fixture.debugElement.query(
      (de) => de.nativeElement.tagName === 'DIV',
    );
    const directive = debugEl.injector.get(FngrDirective);
    expect(directive.managerRef).toBeDefined();
    expect(directive.managerRef.element).toBe(debugEl.nativeElement);
  });
});
