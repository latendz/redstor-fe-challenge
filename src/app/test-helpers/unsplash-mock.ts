import { of } from 'rxjs';

export function createUnsplashMock() {
  const mock = jasmine.createSpyObj('UnsplashService', [
    'listCollections',
    'listCollectionPhotos',
    'getPhoto',
  ]);

  mock.listCollections.and.returnValue(of([]));
  mock.listCollectionPhotos.and.returnValue(of([]));
  mock.getPhoto.and.returnValue(of(null as any));

  return mock;
}
