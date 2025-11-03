import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErrorStateComponent } from './error-state.component';
import { By } from '@angular/platform-browser';

describe('ErrorStateComponent', () => {
  let component: ErrorStateComponent;
  let fixture: ComponentFixture<ErrorStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorStateComponent], // standalone
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorStateComponent);
    component = fixture.componentInstance;
  });

  it('hides while loading', () => {
    component.loading = true;
    component.error = 'Boom';
    fixture.detectChanges();
    const card = fixture.debugElement.query(By.css('.error-card'));
    expect(card).toBeNull();
  });

  it('shows error when not loading and error present', () => {
    component.loading = false;
    component.error = 'Boom';
    fixture.detectChanges();
    const msg = fixture.debugElement.query(By.css('.message'))?.nativeElement.textContent?.trim();
    expect(msg).toContain('Boom');
  });

  it('emits when retry clicked', () => {
    component.loading = false;
    component.error = 'Oops';
    component.retryLabel = 'Retry';
    spyOn(component.retry, 'emit');
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button'));
    btn.triggerEventHandler('click');
    expect(component.retry.emit).toHaveBeenCalled();
  });
});
