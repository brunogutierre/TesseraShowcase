/** How accessible the demo is, how that is checked and how to report a problem. */
export function Accessibility() {
  return (
    <div className="prose">
      <p>
        Northvale Bank is a demo, and we want everyone to be able to use it, including people who
        use a screen reader, a keyboard only, voice control, zoom or high-contrast settings.
      </p>

      <h2>Conformance</h2>
      <p>
        This site aims to conform to the{' '}
        <a href="https://www.w3.org/TR/WCAG22/">Web Content Accessibility Guidelines (WCAG) 2.2</a>{' '}
        at level AA. We believe it does, with the limitations listed below.
      </p>

      <h2>What you can expect</h2>
      <ul>
        <li>Every action works with a keyboard, with a visible focus indicator.</li>
        <li>
          A skip link at the top of each page, and focus that moves to the page heading when you go
          to another page.
        </li>
        <li>
          Forms that name every field, list every error at the top with a link to its field, and say
          how to fix it.
        </li>
        <li>Light and dark modes and three themes, all with text contrast of at least 4.5:1.</li>
        <li>A right-to-left layout, with arrow keys that follow the mirrored layout.</li>
        <li>Pages that reflow on a phone and at 400% zoom without scrolling sideways.</li>
      </ul>

      <h2>How we check it</h2>
      <ul>
        <li>
          Automated tests run on every change: axe checks each page against WCAG 2.2 A and AA in
          light, dark and right-to-left; the main tasks are tested on a desktop and a phone screen
          size; and every page is checked for sideways scrolling at 320 pixels wide, the width of a
          laptop screen at 400% zoom.
        </li>
        <li>The components come from Tessera, whose every story is also checked with axe.</li>
      </ul>

      <h2>Known limitations</h2>
      <ul>
        <li>
          The right-to-left layout keeps its text in English, since it demonstrates the layout
          rather than a translation.
        </li>
        <li>The site has no translation into other languages yet.</li>
      </ul>

      <h2>Feedback</h2>
      <p>
        If something gets in your way, please{' '}
        <a href="https://github.com/brunogutierre/TesseraShowcase/issues">
          open an issue on GitHub
        </a>{' '}
        and say which page and what you were trying to do.
      </p>

      <p>This statement was written on December 22, 2026.</p>
    </div>
  );
}
