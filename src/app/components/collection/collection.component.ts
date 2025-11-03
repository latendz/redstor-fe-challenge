import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { UnsplashService } from '@app/services';
import { IPhoto } from '@app/interfaces';
import { Observable, Subject, combineLatest, of, merge } from 'rxjs';
import {
  catchError,
  distinctUntilChanged,
  filter,
  map,
  shareReplay,
  startWith,
  switchMap,
  tap,
  take,
} from 'rxjs/operators';
import { toPhotoCard } from '@app/shared/media-card/card.adapters';
import { TranslocoService } from '@ngneat/transloco';

type VM = {
  photos: IPhoto[];
  collectionId: string;
  page: number;
  canPrev: boolean;
  canNext: boolean;
};

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  styleUrls: ['./collection.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionComponent {
  private readonly api = inject(UnsplashService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly transloco = inject(TranslocoService);
  private readonly scroller = inject(ViewportScroller);

  readonly perPage = 15;

  private readonly collectionId$ = this.route.paramMap.pipe(
    map((p) => p.get('collectionId')),
    filter((id): id is string => !!id),
    distinctUntilChanged()
  );

  private readonly initialPage = (() => {
    const snap = Number(this.route.snapshot.queryParamMap.get('page') ?? 1);
    return Number.isFinite(snap) && snap > 0 ? Math.floor(snap) : 1;
  })();

  private readonly page$ = this.route.queryParamMap.pipe(
    map((q) => {
      const raw = Number(q.get('page') ?? 1);
      return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 1;
    }),
    startWith(this.initialPage),
    distinctUntilChanged()
  );


  private readonly reload$ = new Subject<void>();

  private readonly errorSubject = new Subject<string | null>();
  readonly error$ = this.errorSubject.asObservable();

  private readonly photosRaw$: Observable<IPhoto[]> = combineLatest([
    this.collectionId$,
    this.page$,
    this.reload$.pipe(startWith<void>(undefined)),
  ]).pipe(
    tap(() => this.errorSubject.next(null)), 
    switchMap(([id, page]) =>
      this.api.listCollectionPhotos(id, page, this.perPage).pipe(
        catchError(() => {
          this.errorSubject.next(
            this.transloco.translate('errors.collectionPhotos')
          );
          return of<IPhoto[]>([]);
        })
      )
    ),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  readonly isLoading$: Observable<boolean> = merge(
    merge(this.collectionId$, this.page$, this.reload$).pipe(map(() => true)),
    this.photosRaw$.pipe(map(() => false))
  ).pipe(startWith(true), distinctUntilChanged());

  readonly vm$: Observable<VM> = combineLatest([
    this.photosRaw$,
    this.collectionId$,
    this.page$,
  ]).pipe(
    map(([photos, id, page]) => ({
      photos,
      collectionId: id,
      page,
      canPrev: page > 1,
      canNext: photos.length === this.perPage,
    })),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  protected readonly toPhotoCard = toPhotoCard;
  trackById = (_: number, item: IPhoto) => item.id ?? _;

  private navigateToPage(newPage: number) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: newPage },
      queryParamsHandling: 'merge',
    });
    this.scroller.scrollToPosition([0, 0]);
  }

  nextPage() {
    this.vm$
      .pipe(take(1), map((vm) => vm.page + 1))
      .subscribe((p) => this.navigateToPage(p));
  }

  prevPage() {
    this.vm$
      .pipe(take(1), map((vm) => Math.max(1, vm.page - 1)))
      .subscribe((p) => this.navigateToPage(p));
  }
  
  reload(): void {
    this.reload$.next();
  }

  readonly homePage = (() => {
    const hp = Number(this.route.snapshot.queryParamMap.get('hp') ?? NaN);
    return Number.isFinite(hp) && hp > 0 ? Math.floor(hp) : undefined;
  })();
}
