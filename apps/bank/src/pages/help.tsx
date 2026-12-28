import { Accordion, AccordionItem, Card } from '@brunogutierre/tessera-react';
import { href } from '../router';

/** Questions a Northvale customer might ask, answered in an accordion. */
export function Help() {
  return (
    <div className="prose">
      <p>Answers to common questions about Northvale. Choose a question to read its answer.</p>

      <h2>Frequently asked questions</h2>
      <Accordion>
        <AccordionItem heading="Is Northvale a real bank?" defaultExpanded>
          <p>
            No. Northvale Bank is a fictional company, and every account, person and transaction
            here is sample data. It shows what an app built with the Tessera design system looks and
            feels like.
          </p>
        </AccordionItem>
        <AccordionItem heading="How long does a transfer take?">
          <p>
            Between your own Northvale accounts, money moves at once. A transfer to another person
            arrives within 30 minutes. A scheduled transfer leaves on the next payday, the 1st or
            the 15th.
          </p>
        </AccordionItem>
        <AccordionItem heading="Why can I not send more than my balance?">
          <p>
            Your chequing and savings accounts have no overdraft, so a transfer can use only the
            money that is available. The transfer form shows the limit under the amount.
          </p>
        </AccordionItem>
        <AccordionItem heading="How do I switch to dark mode or a right-to-left layout?">
          <p>
            Open <a href={href('/settings')}>Settings</a>. Theme, mode and reading direction apply
            at once and stay as you leave them the next time you visit.
          </p>
        </AccordionItem>
        <AccordionItem heading="What does Northvale keep about me?">
          <p>
            Nothing leaves your browser. Your appearance choices are saved in its local storage, and
            clearing your browser data removes them.
          </p>
        </AccordionItem>
      </Accordion>

      <Card>
        <p>
          Using a screen reader, a keyboard or zoom? Read how this site supports them in the{' '}
          <a href={href('/accessibility')}>accessibility statement</a>.
        </p>
      </Card>
    </div>
  );
}
