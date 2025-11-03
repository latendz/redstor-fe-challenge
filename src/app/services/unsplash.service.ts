import { Injectable } from '@angular/core';
import { createApi } from 'unsplash-js';
import { environment } from '@environments/environment';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';

import { ICollection } from '@app/interfaces/collection.interface';
import { IPhoto } from '@app/interfaces/photo.interface';

@Injectable({ providedIn: 'root' })
export class UnsplashService {
 
  private readonly api = createApi({
    accessKey: environment.unsplashAccessKey,
    fetch: (input: RequestInfo | URL, init?: RequestInit) => fetch(input, init),
  });

  listCollections(page = 1, perPage = 12): Observable<ICollection[]> {
    return from(this.api.collections.list({ page, perPage })).pipe(
      map(res => res.response?.results ?? [])
    );
  }

  listCollectionPhotos(collectionId: string, page = 1, perPage = 12): Observable<IPhoto[]> {
    return from(this.api.collections.getPhotos({ collectionId, page, perPage })).pipe(
      map(res => res.response?.results ?? [])
    );
  }

  getPhoto(photoId: string): Observable<IPhoto> {
    return from(this.api.photos.get({ photoId })).pipe(
      map(res => res.response as unknown as IPhoto)
    );
  }
}
