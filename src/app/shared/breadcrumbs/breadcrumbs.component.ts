import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, inject, Input } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, Params } from '@angular/router';
import { Observable, map } from 'rxjs';

type Crumb = {
  label: string;
  url?: string | any[];
  commands?: any[];
  queryParams?: Params;
};

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumbs.component.html',
  styleUrls: ['./breadcrumbs.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsComponent {
  @Input() items?: Crumb[];

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly crumbs$: Observable<Crumb[]> = this.route.url.pipe(
    map(() => {
      const root = this.router.routerState.snapshot.root;

      const hp   = root.queryParamMap.get('hp');     
      const cp   = root.queryParamMap.get('cp');     
      const page = root.queryParamMap.get('page');  

      const getParam = (name: string): string | null => {
        let n: any = root;
        while (n) {
          const val = n.paramMap?.get?.(name);
          if (val) return val;
          n = n.firstChild;
        }
        return null;
      };

      const collectionId = getParam('collectionId');
      const photoId      = getParam('photoId');

      const crumbs: Crumb[] = [];

      crumbs.push({
        label: 'Home',
        commands: ['/'],
        queryParams: hp ? { page: Number(hp) } : undefined,
      });

      if (collectionId) {
        const qp: Params = {};
        if (hp)   qp['hp']   = Number(hp);                 
        const backTo = cp ?? page;
        if (backTo) qp['page'] = Number(backTo);           

        crumbs.push({
          label: 'Collection',
          commands: ['/collection', collectionId],
          queryParams: Object.keys(qp).length ? qp : undefined,
        });
      }

      if (photoId) {
        crumbs.push({ label: 'Photo' });
      }

      return crumbs;
    })
  );
}
