import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { Observable, combineLatest } from 'rxjs';
import {
  distinctUntilChanged,
  map,
  shareReplay,
  startWith,
  switchMap,
  take,
  tap,
} from 'rxjs/operators';

import { CollectionsFacade } from '@app/store/collections/collections.facade';
import { MediaCardCollection } from '@app/shared/media-card/card.models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type VM = {
  collections: MediaCardCollection[];
  page: number;
  canPrev: boolean;
  canNext: boolean;
};

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly facade = inject(CollectionsFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly scroller = inject(ViewportScroller);

  readonly perPage = 12;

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

  constructor() {
    this.page$
      .pipe(
        tap((page) => this.facade.load(page, this.perPage)),
        takeUntilDestroyed()
      )
      .subscribe();
  }

  private readonly collections$: Observable<MediaCardCollection[]> = this.page$.pipe(
    switchMap((page) => this.facade.collections$(page, this.perPage)),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  readonly isLoading$: Observable<boolean> = this.page$.pipe(
    switchMap((page) => this.facade.loading$(page, this.perPage)),
    startWith(true)
  );

  readonly error$: Observable<string> = this.page$.pipe(
    switchMap((page) => this.facade.error$(page, this.perPage)),
    map((e) => e ?? ''),
    startWith('')
  );

  readonly vm$: Observable<VM> = combineLatest([this.collections$, this.page$]).pipe(
    map(([collections, page]) => ({
      collections,
      page,
      canPrev: page > 1,
      canNext: collections.length === this.perPage,
    })),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  trackById = (_: number, item: MediaCardCollection) => item.id ?? _;

  private navigateToPage(newPage: number) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: newPage },
      queryParamsHandling: 'merge',
    });
    this.scroller.scrollToPosition([0, 0]);
  }

  nextPage() {
    this.vm$.pipe(take(1), map((vm) => vm.page + 1)).subscribe((p) => this.navigateToPage(p));
  }

  prevPage() {
    this.vm$.pipe(take(1), map((vm) => Math.max(1, vm.page - 1))).subscribe((p) => this.navigateToPage(p));
  }

  reload(): void {
    this.page$.pipe(take(1)).subscribe((page) => this.facade.load(page, this.perPage, true));
  }
}
