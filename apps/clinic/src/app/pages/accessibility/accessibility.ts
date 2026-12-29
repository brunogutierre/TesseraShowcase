import { ChangeDetectionStrategy, Component } from '@angular/core';
import { injectText } from '../../data/text';

/** What the portal promises for accessibility, how that is checked, and where it falls short. */
@Component({
  selector: 'app-accessibility',
  templateUrl: './accessibility.html',
  styleUrl: './accessibility.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Accessibility {
  protected readonly text = injectText();
  /** When this statement was last reviewed against the portal. */
  protected readonly reviewed = '2026-12-28';
  protected readonly issues = 'https://github.com/brunogutierre/TesseraShowcase/issues';
}
