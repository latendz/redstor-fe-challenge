import { TranslocoTestingModule } from '@ngneat/transloco';

export function provideI18n() {
  return TranslocoTestingModule.forRoot({
    langs: {
      en: {
        common: { retry: 'Retry' },
        home: { pager: { previous: 'Previous', next: 'Next', page: 'Page {{page}}' } },
        collection: { empty: { title: 'No photos', subtitle: 'Try another' } },
        photo: { back: 'Back', likes: 'Likes', views: 'Views', untitled: 'Untitled', unknownCreator: 'Unknown' },
        errors: { generic: 'Something went wrong', photo: 'Failed to load photo', collectionPhotos: 'Failed to load photos' }
      }
    },
    translocoConfig: { availableLangs: ['en'], defaultLang: 'en' }
  });
}
export { TranslocoTestingModule };

