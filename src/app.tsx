import { Card } from '@brunogutierre/tessera-react';

/** Northvale Bank: a demo digital bank built only from the published Tessera packages. */
export function App() {
  return (
    <main className="page">
      <h1>Northvale Bank</h1>
      <Card as="section">
        <p>Everyday banking, built with the Tessera React components.</p>
      </Card>
    </main>
  );
}
