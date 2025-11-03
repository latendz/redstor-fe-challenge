export type MediaCardVariant = 'collection' | 'photo' | 'detail';

export interface MediaCardBase {
  id: string;
  imageUrl: string;
  alt: string;
  ariaLabel?: string;
  routerLink?: string | any[];
  clickable?: boolean;
}

export interface MediaCardCollection extends MediaCardBase {
  variant: 'collection';
  title: string;
}

export interface MediaCardPhoto extends MediaCardBase {
  variant: 'photo';
  likes?: number;
}

export interface MediaCardDetail extends MediaCardBase {
  variant: 'detail';
  chips?: string[];
}

export type MediaCardInput = MediaCardCollection | MediaCardPhoto | MediaCardDetail;
