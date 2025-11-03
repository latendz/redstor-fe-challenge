// src/app/components/home/home.component.spec.ts
import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { HomeComponent } from './home.component';
import { CollectionsFacade } from '@app/store/collections/collections.facade';

// 👇 Mock Transloco pipe
@Pipe({ name: 'transloco' })
class MockTranslocoPipe implements PipeTransform {
  transform(value: string, _params?: unknown): string {
    return value; // or `${value} (t)`
  }
}

describe('HomeComponent', () => {
  let facadeMock: jasmine.SpyObj<CollectionsFacade>;

  beforeEach(async () => {
    facadeMock = jasmine.createSpyObj<CollectionsFacade>('CollectionsFacade', [
      'load', 'collections$', 'loading$', 'error$',
    ]);
    facadeMock.collections$.and.returnValue(of([]));
    facadeMock.loading$.and.returnValue(of(false));
    facadeMock.error$.and.returnValue(of(null));

    await TestBed.configureTestingModule({
      declarations: [HomeComponent, MockTranslocoPipe], // 👈 add stub pipe here
      imports: [RouterTestingModule],
      providers: [
        { provide: CollectionsFacade, useValue: facadeMock },
        {
          provide: ActivatedRoute,
          useValue: {
            queryParamMap: of(convertToParamMap({ page: '1' })),
            snapshot: { queryParamMap: convertToParamMap({ page: '1' }) },
          },
        },
        { provide: ViewportScroller, useValue: { scrollToPosition: () => {} } },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it('should create and trigger initial load', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
    expect(facadeMock.load).toHaveBeenCalledWith(1, 12);
  });
});
