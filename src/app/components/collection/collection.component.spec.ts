import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { provideI18n } from '../../test-helpers/transloco-testing';
import { CollectionComponent } from './collection.component';
import { UnsplashService } from '@app/services/unsplash.service';
import { createUnsplashMock } from '@app/test-helpers/unsplash-mock';

describe('CollectionComponent', () => {
  let fixture: ComponentFixture<CollectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CollectionComponent],
      imports: [RouterTestingModule, provideI18n()],
      providers: [{ provide: UnsplashService, useValue: createUnsplashMock() }],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(CollectionComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
