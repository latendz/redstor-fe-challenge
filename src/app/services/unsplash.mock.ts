import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';
import { ICollection, IPhoto } from '@app/interfaces';

function pageSlice<T>(arr: T[], page: number, perPage: number): T[] {
  const start = (page - 1) * perPage;
  return arr.slice(start, start + perPage);
}

const mockCollections: ICollection[] = Array.from({ length: 30 }).map((_, i) => {
  const idNum = i + 1; 
  const col: ICollection = {
    id: idNum, 
    title: `Mock Collection #${idNum}`,
    published_at: new Date(2024, 0, 1 + i),
    total_photos: 42 + i,
    cover_photo: {
      id: `p-${idNum}`,
      urls: {
        small: `https://picsum.photos/seed/col-${idNum}/400/300`,
        thumb: `https://picsum.photos/seed/col-${idNum}/200/150`,
        regular: `https://picsum.photos/seed/col-${idNum}/1200/800`,
        full: `https://picsum.photos/seed/col-${idNum}/1600/1067`,
      } as any,
    } as any,
  };
  return col;
});

const mockPhotosByCollection: Record<string, IPhoto[]> = {};
mockCollections.forEach((c, idx) => {
  const cid = String(c.id); // string key
  mockPhotosByCollection[cid] = Array.from({ length: 50 }).map((_, i) => {
    const n = idx * 1000 + i + 1;
    const photo: IPhoto = {
      id: `${cid}-p${i + 1}`,
      description: `Mock Photo ${n}`,
      alt_description: `Alt ${n}`,
      likes: 50 + i,
      views: 1000 + i * 13,
      color: ['#8899aa', '#556677', '#333333', '#aa9988'][i % 4],
      urls: {
        small: `https://picsum.photos/seed/${cid}-sm-${i + 1}/400/300`,
        regular: `https://picsum.photos/seed/${cid}-rg-${i + 1}/1200/800`,
        full: `https://picsum.photos/seed/${cid}-fl-${i + 1}/1600/1067`,
      } as any,
      user: {
        name: `Mock User ${((i % 7) + 1)}`,
        location: ['Cape Town', 'Joburg', 'Nairobi', 'Lagos'][i % 4],
        profile_image: { medium: `https://i.pravatar.cc/64?img=${(i % 70) + 1}` } as any,
      } as any,
    };
    return photo;
  });
});

@Injectable({ providedIn: 'root' })
export class UnsplashMockService {
  listCollections(page = 1, perPage = 12) {
    return of(pageSlice(mockCollections, page, perPage)).pipe(delay(200));
  }

  listCollectionPhotos(collectionId: string, page = 1, perPage = 15) {
    const key = String(collectionId);
    const all = mockPhotosByCollection[key] ?? mockPhotosByCollection['1'];
    return of(pageSlice(all, page, perPage)).pipe(delay(200));
  }

  getPhoto(photoId: string) {
    const all = Object.values(mockPhotosByCollection).flat();
    const match = all.find((p) => p.id === photoId) ?? all[0];
    return of(match).pipe(delay(150));
  }
}
