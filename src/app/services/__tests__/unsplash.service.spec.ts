import { TestBed } from '@angular/core/testing';
import { UnsplashService } from '../unsplash.service';
import { firstValueFrom } from 'rxjs';
import { ICollection } from '@app/interfaces/collection.interface';
import { IPhoto } from '@app/interfaces/photo.interface';

describe('UnsplashService', () => {
  let service: UnsplashService;

  const okList = <T>(results: T[]) => Promise.resolve({ response: { results } } as any);
  const okItem = <T>(item: T) => Promise.resolve({ response: item } as any);
  const fail = (status = 403) => Promise.reject({ status });

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnsplashService);

    (service as any).api = {
      collections: {
        list: jasmine.createSpy('list'),
        getPhotos: jasmine.createSpy('getPhotos'),
      },
      photos: {
        get: jasmine.createSpy('get'),
      },
    };
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('listCollections returns mapped results', async () => {
    const mock: ICollection[] = [
      ({ id: 'c1' } as unknown) as ICollection,
      ({ id: 'c2' } as unknown) as ICollection,
    ];
    ((service as any).api.collections.list as jasmine.Spy).and.returnValue(okList(mock));

    const res = await firstValueFrom(service.listCollections(2, 12));
    expect(res.map(c => String(c.id))).toEqual(['c1', 'c2']);
    expect((service as any).api.collections.list)
      .toHaveBeenCalledWith({ page: 2, perPage: 12 });
  });

  it('listCollectionPhotos returns mapped results', async () => {
    const mock: IPhoto[] = [
      ({ id: 'p1' } as unknown) as IPhoto,
      ({ id: 'p2' } as unknown) as IPhoto,
    ];
    ((service as any).api.collections.getPhotos as jasmine.Spy).and.returnValue(okList(mock));

    const res = await firstValueFrom(service.listCollectionPhotos('abc', 3, 10));
    expect(res.map(p => p.id)).toEqual(['p1', 'p2']);
    expect((service as any).api.collections.getPhotos)
      .toHaveBeenCalledWith({ collectionId: 'abc', page: 3, perPage: 10 });
  });

  it('getPhoto returns mapped item', async () => {
    const mock = ({ id: 'ph1' } as unknown) as IPhoto;
    ((service as any).api.photos.get as jasmine.Spy).and.returnValue(okItem(mock));

    const res = await firstValueFrom(service.getPhoto('ph1'));
    expect(res?.id).toBe('ph1');
    expect((service as any).api.photos.get).toHaveBeenCalledWith({ photoId: 'ph1' });
  });

  it('listCollections handles null/undefined response safely', async () => {
    ((service as any).api.collections.list as jasmine.Spy).and.returnValue(Promise.resolve({}));

    const res = await firstValueFrom(service.listCollections());
    expect(res).toEqual([]);
  });

  it('propagates errors (components should catch)', async () => {
    ((service as any).api.collections.list as jasmine.Spy).and.returnValue(fail(403));

    await expectAsync(firstValueFrom(service.listCollections())).toBeRejected();
  });
});
