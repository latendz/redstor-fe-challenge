import { ICollection, IPhoto } from '@app/interfaces';
import { MediaCardInput } from './card.models';

/** For Home page (collections grid) */
export function toCollectionCard(c: ICollection): MediaCardInput {
  const id = (c?.id ?? '').toString();
  const title = c?.title ?? 'Untitled collection';
  return {
    variant: 'collection',
    id,
    imageUrl: c?.cover_photo?.urls?.small || c?.cover_photo?.urls?.regular || '',
    alt: title || c?.cover_photo?.alt_description || 'Collection',
    title,
    routerLink: ['/collection', id],
    ariaLabel: `Open collection ${title}`.trim()
  };
}

/** For Collection page (photos grid) */
export function toPhotoCard(p: IPhoto, collectionId: string): MediaCardInput {
  const id = (p?.id ?? '').toString();
  const collId = (collectionId ?? '').toString();
  return {
    variant: 'photo',
    id,
    imageUrl: p?.urls?.small || p?.urls?.regular || p?.urls?.full || '',
    alt: p?.alt_description || 'Photo',
    likes: p?.likes ?? 0,
    routerLink: ['/collection', collId, 'photo', id],
    ariaLabel: 'Open photo'
  };
}

/** Optional: for a detail variant */
export function toDetailCard(p: IPhoto): MediaCardInput {
  const id = (p?.id ?? '').toString();
  const likes = p?.likes ?? 0;
  const color = p?.color || '';
  return {
    variant: 'detail',
    id,
    imageUrl: p?.urls?.regular || p?.urls?.full || '',
    alt: p?.alt_description || 'Photo',
    chips: [color, `${likes} likes`].filter(Boolean),
    clickable: false
  };
}
