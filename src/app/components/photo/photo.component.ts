import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPhoto } from '@app/interfaces';
import { UnsplashService } from '@app/services';
import { Observable, Subject, combineLatest, of, merge } from 'rxjs';
import {
  catchError,
  filter,
  map,
  shareReplay,
  startWith,
  switchMap,
  tap,
} from 'rxjs/operators';
import { TranslocoService } from '@ngneat/transloco';

@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  styleUrls: ['./photo.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotoComponent {
  private readonly api = inject(UnsplashService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly transloco = inject(TranslocoService);
  
  readonly collectionId: string = this.route.snapshot.paramMap.get('collectionId') ?? '';

  private readonly reload$ = new Subject<void>();

  private readonly errorSubject = new Subject<string | null>();
  readonly error$: Observable<string> = this.errorSubject.asObservable().pipe(
    map(err => err ?? ''),
    startWith('')
  );

  private readonly photoId$ = this.route.paramMap.pipe(
    map(p => p.get('photoId')),
    filter((id): id is string => !!id)
  );

  readonly photo$: Observable<IPhoto | null> = combineLatest([
    this.photoId$,
    this.reload$.pipe(startWith<void>(undefined))
  ]).pipe(
    tap(() => this.errorSubject.next(null)), 
    switchMap(([id]) =>
      this.api.getPhoto(id).pipe(
        catchError(() => {
          this.errorSubject.next(
            this.transloco.translate('errors.photo', {
              defaultValue: 'Unable to load photo.'
            })
          );
          return of(null);
        })
      )
    ),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  readonly isLoading$: Observable<boolean> = merge(
    merge(this.photoId$, this.reload$).pipe(map(() => true)),
    this.photo$.pipe(map(() => false))
  ).pipe(startWith(true));

  reload(): void {
    this.reload$.next();
  }

  handleGotoCollection(): void {
    if (this.collectionId) {
      this.router.navigate(['collection', this.collectionId], { queryParamsHandling: 'merge' });
    }
  }
}
