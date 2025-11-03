
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { provideI18n } from '../../test-helpers/transloco-testing';
import { PhotoComponent } from './photo.component';
import { BreadcrumbsComponent } from '@app/shared/breadcrumbs/breadcrumbs.component'; // if used
import { UnsplashService } from '@app/services/unsplash.service';
import { createUnsplashMock } from '@app/test-helpers/unsplash-mock';

describe('PhotoComponent', () => {
  let fixture: ComponentFixture<PhotoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PhotoComponent],
      imports: [
        RouterTestingModule,
        provideI18n(),
        BreadcrumbsComponent, // if your template references <app-breadcrumbs>
      ],
      providers: [{ provide: UnsplashService, useValue: createUnsplashMock() }],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
