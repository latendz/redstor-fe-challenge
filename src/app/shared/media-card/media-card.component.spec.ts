import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';
import { MediaCardComponent } from './media-card.component';

describe('MediaCardComponent', () => {
  let fixture: ComponentFixture<MediaCardComponent>;
  let component: MediaCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,  
        MediaCardComponent    
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MediaCardComponent);
    component = fixture.componentInstance;
  });

  it('renders a collection card with title badge', () => {
    component.card = {
      variant: 'collection',
      id: 'c1',
      imageUrl: 'img.jpg',
      alt: 'Collection',
      title: 'Ghouls & Ghosts',
      routerLink: ['/collection', 'c1']
    };
    fixture.detectChanges();

    const titleEl = fixture.debugElement.query(By.css('.badge .title'))!.nativeElement as HTMLElement;
    expect(titleEl.textContent!.trim()).toBe('Ghouls & Ghosts');

    const hostA = fixture.debugElement.query(By.css('a.mc-tile'));
    expect(hostA).toBeTruthy();
  });

  it('renders a photo card with likes badge', () => {
    component.card = {
      variant: 'photo',
      id: 'p1',
      imageUrl: 'img.jpg',
      alt: 'Photo',
      likes: 42
    };
    fixture.detectChanges();

    const likesEl = fixture.debugElement.query(By.css('.badge.top-right span'))!.nativeElement as HTMLElement;
    expect(likesEl.textContent!.trim()).toBe('42');

    const hostBtn = fixture.debugElement.query(By.css('button.mc-tile'));
    expect(hostBtn).toBeTruthy();
  });

  it('falls back to button host when no routerLink', () => {
    component.card = {
      variant: 'collection',
      id: 'c2',
      imageUrl: 'x.jpg',
      alt: 'x',
      title: 'No Link'
    };
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button.mc-tile'));
    expect(btn).toBeTruthy();
  });
});
