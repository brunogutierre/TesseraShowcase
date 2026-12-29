import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Any address the portal does not know. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1 i18n="@@notFound.title">Page not found</h1>
    <p class="lede" i18n="@@notFound.body">
      This address is not part of the portal. It may have moved, or the link may be incomplete.
    </p>
    <a routerLink="/" i18n="@@notFound.home">Go to the home page</a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {}
