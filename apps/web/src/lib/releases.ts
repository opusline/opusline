import { m } from "@/paraglide/messages.js";

import { isReleaseUnread, type ReleaseType } from "./semver";

export type ReleaseItemKind = "new" | "improved" | "fixed";

export type Release = {
  version: string;
  date: string;
  items: { kind: ReleaseItemKind; text: string }[];
};

export const RELEASES: Release[] = [
  // release-notes:insert
  {
    version: "0.36.1",
    date: "2027-01-02",
    items: [
      {
        kind: "fixed",
        text: "With several bank accounts, the safe-to-transfer amount and the declarations no longer deduct transfers and payments your balance already shows.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.36.0",
    date: "2026-11-13",
    items: [
      {
        kind: "new",
        text: "API tokens can now also read your missions, your treasury and your declarations, each ticked separately when you create the token.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.35.1",
    date: "2026-11-12",
    items: [
      {
        kind: "fixed",
        text: "The CA3 VAT declaration now uses the 2026 form box codes: 2A becomes A3 and 3B becomes B4.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.35.0",
    date: "2026-10-21",
    items: [
      {
        kind: "new",
        text: "Business account (beta): connect several banks side by side, each account with its own balance, and transfers between them are recognized instead of showing up as expenses.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "An invoice recorded from another tool can now be deleted from its panel as long as no payment or bank transaction is attached to it, and the time it billed goes back to “to invoice”. When you write your invoices in Opusline, « Créer la facture » in the to-do list now opens the editor on that mission.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Business account (beta): a movement wrongly marked as a transfer between your accounts can be set back to a regular payment or expense.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.34.0",
    date: "2026-10-18",
    items: [
      {
        kind: "new",
        text: "API: each invoice now carries its net after URSSAF and income tax, and a new read lists the worked periods not invoiced yet.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Personal access tokens: create one in Settings › Security to let another application read your invoices.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): automatic payment reminders. An invoice sent from Opusline carries its own reminder setting — off, the day after the due date, days 3 and 10, or every week — seeded from your E-mails defaults and adjustable on its page. Each morning Opusline e-mails the « Relance de paiement » template, PDF attached, to the addresses the invoice went to, stops as soon as the invoice is paid or a bank payment is matched, and writes every reminder into the history. « Relancer maintenant » sends one on the spot.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Claude can read your receipts in Expenses, scans and photos included: paste your own Anthropic API key under Settings › Integrations. Without a key, PDFs are still read on your server.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): the e-mails Opusline will send your clients now have their templates — new invoice, new quote, credit note, payment reminder — with built-in wording in French or English after your documents' language, placeholders such as {numero}, {montant} or {echeance}, and a sample preview. Through the API for now: the page to edit them and the send button follow. They leave from the instance's address in your trade name, and replies come to your contact address.", // i18n-ignore
      },
      {
        kind: "new",
        text: "A credit note on a paid invoice is settled by marking the refund done, matched to its bank debit if you like, or by deducting it from the client's next invoice; URSSAF and VAT take it off the month the money moved.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Credit notes: an issued invoice is corrected by a credit note numbered in its own series, which cancels the invoice, reduces what is due, or records what the client is owed back.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Credit notes in the invoice page: correct, partly credit or cancel an issued invoice, preview the credit note before issuing it, mark its refund done, or deduct it from the client's next invoice.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Identity settings now hold your company logo, your IBAN and BIC, and your RCS or RM registration.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Réglages → Intégrations: connect your Super PDP account, the plateforme agréée Opusline uses for electronic invoices. Opusline checks the credentials, shows whether Super PDP verified your company and the address where other platforms route invoices to you, and keeps the secret encrypted. Receiving supplier invoices into Dépenses follows in a coming release.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): the supplier invoices your plateforme agréée receives land in Dépenses on their own, every night or on demand from « Reçues par la plateforme »: one expense per invoice, filled from the invoice's own data, its PDF filed as the receipt, and its status followed as the platform reports it.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Réglages has a new « Avant-première » tab, where you can try features before they are finished. Invoicing in Opusline is the first one: write, number and issue your invoices, with a catalogue and a live preview.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): Facturation gains an « E-mails » page. The four messages that go with your documents — new invoice, new quote, credit note, payment reminder — are edited there, with the placeholders a click away, a live preview filled with sample figures, a way back to the built-in wording, and a test send to your own address.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): a quote issued in another tool is recorded from Nouveau → « Devis émis ailleurs », with its own reference, its amount before tax, the day it went out and the client's answer, its PDF filed under the client. Opusline follows it like its own quotes — accepted, refused, expired — and invoices it as one line at its figure. When your settings say quotes are written elsewhere, the Devis page's button records one by default.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): each invoice written in Opusline now has its own page: the document as the client receives it in French or English, a PDF download in either language, its history, a draft to resume, a payment to record, and a « Dupliquer » button to start the next one from it.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): write invoices in Opusline: pick a client, import a mission's unbilled time, add services from your catalogue or free lines, and watch the invoice take shape in a live French or English preview before saving the draft or validating it with its legal number.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): catalogue: keep your usual services with their unit, price and VAT rate, ready to add to an invoice or a quote.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): invoicing now has its own section, with its navigation, what is left to collect at a glance, and a way back to the rest of Opusline.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): invoicing settings: choose where you write your invoices, your default payment term (up to 45 days end of month), quote validity, late-payment penalties checked against the legal minimum, and the mentions printed on your documents.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Fill an invoice or a quote from a text: give your AI the prompt the editor provides, paste its answer, and the client, the lines and the terms are filled in for you to check.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): an accepted quote turns into invoices from its page: the deposit it asked for, then the balance with the deposit deducted, or the whole quote at once. Each invoice opens as a draft in the editor, names the quote on its sheet, and the quote lists what it has billed so far.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): quotes. Write a quote in the same editor as your invoices, with its validity and the deposit due on acceptance; validating it numbers it in the quotes' own series and files the PDF with its « Bon pour accord » box. The Devis list follows each one — awaiting answer, accepted, refused, expired — and the quote's page records the client's answer or sends an expired one again.", // i18n-ignore
      },
      {
        kind: "new",
        text: "In beta (Réglages → Avant-première): invoices and quotes leave from Opusline. « Envoyer par e-mail » on a document opens its send page: the client's address ticked (add another, put yourself in copy), the message from your template and editable for this send, what the client will receive side by side with the document, a test to your own address, and for an invoice whether automatic reminders start once the due date passes. The PDF goes along, and the invoice's history keeps who got it and when.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "In beta (Réglages → Avant-première): the invoices list follows where you write your invoices: « Créer une facture » opens the editor when you write them in Opusline, with « Ajouter une facture émise ailleurs » one click away in its menu, and invoices recorded from another tool are marked as such.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Invoices: the list loads with less work, each client's open and late totals take credit notes off, and paying or sending an invoice no longer reloads it twice.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Invoicing: the document preview shrinks to fit its column, so the whole page shows in the editors and on a phone instead of being cut on the right.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "An invoice can be paid in several payments: record a deposit or a partial transfer, see what is still due, and let the bank matching settle the rest. URSSAF and VAT follow each payment on the day it landed.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "With an Anthropic key saved, choose per receipt whether Claude or your server reads it, right above the drop zone in Expenses.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Accessibility: the counts on filter chips are dark enough to read against the page.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Clients: the pending amount counts only what is left after payments and credit notes, and the year to date takes credit notes off, matching the invoices and revenue pages.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Invoices: the payment a credit-note deduction wrote on an invoice can no longer be removed on its own, which left the two invoices out of balance.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Invoices: the history shows a partial payment's amount as money instead of a raw number of cents.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Invoices: a deposit cancelled by a credit note is no longer deducted from the balance, reminders state what is left to pay (new {reste} placeholder), and accounts without invoicing no longer send reminders or sync their e-invoicing inbox.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Invoices: the amounts to collect, overdue and expected now count only what is still owed after partial payments and credit notes, and a quote's linked invoices show their real status.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Accessibility: buttons that navigate, such as « New client », are announced as links again instead of buttons.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Invoicing: opening an editor no longer flashes a failed preview before the document can be priced.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Invoices, quotes and credit notes: downloading an issued document in the other language now gives that translation instead of the original file; its own language still downloads the copy filed when it was issued.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "E-mails: an invoice or quote without a title is named after its mission, or left without an object, instead of repeating its number; the default subjects drop the title in brackets.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.33.5",
    date: "2026-10-16",
    items: [
      {
        kind: "fixed",
        text: "Shine bank sync now retrieves booked transactions and recovers recent history after earlier syncs returned no movements.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.33.4",
    date: "2026-10-15",
    items: [
      {
        kind: "fixed",
        text: "Bank sync: listing banks and connecting one no longer fails with an error after the first try.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.33.3",
    date: "2026-10-15",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.33.2",
    date: "2026-10-15",
    items: [
      {
        kind: "improved",
        text: "Screen readers and voice control now hear the same words you see on calendar days, week and CRA cells, totals, deadlines, documents and revenue bars.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.33.1",
    date: "2026-10-15",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.33.0",
    date: "2026-10-13",
    items: [
      {
        kind: "improved",
        text: "Client and mission pages now fit a phone screen: the tabs scroll sideways and the forms no longer run off the edge.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Revenue, expenses, treasury, bank and declarations now fit a phone screen, and the expense and subscription forms open full width there.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "The invoice list fits a phone screen: the status moves under the mission so every column stays readable.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Settings work on a phone: the sections become tabs you can swipe through above the form.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "On a phone, the menu now closes once you pick a screen, and the header keeps the timer within reach instead of running off the edge.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "On a touch screen, small buttons, chips, switches and help icons are easier to hit: they take taps a little beyond their edges, and respond without the double-tap delay.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "On a phone, the week reads one day at a time, the timer opens in a sheet within thumb's reach, lists fit the screen instead of scrolling sideways, and the CRA calendar fits too.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "On a phone, the 2042 and CFE sheets show their title on one line and keep every action button on screen.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "On a phone, subscription cards keep the supplier's name readable, and the subscription form stacks its fields instead of squeezing them into two columns.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Tapping into a field on an iPhone no longer zooms the page in, and SIRET and phone fields open the numeric keyboard.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "On a phone, a dialog taller than the screen now scrolls inside itself instead of running off both ends, and wide content no longer spills past a dialog's edge.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "On a small phone, the « can't scan? » link in the authenticator setup no longer runs past the dialog's edge.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.32.1",
    date: "2026-10-11",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.32.0",
    date: "2026-10-06",
    items: [
      {
        kind: "new",
        text: "Deadline reminders by email: on an instance with a mailer configured, you get one morning email a week before, the day before and on the day a fiscal deadline or an unpaid invoice falls due.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Settings → Notifications: choose whether Opusline emails you security alerts and deadline reminders.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Forgot your password? On an instance with a mailer configured, the sign-in page emails you a link to choose a new one.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Security alerts by email: on an instance with a mailer configured, you are told when your password or sign-in email changes, when two-step verification or a passkey is added or removed, when a browser is trusted and when a recovery code is used.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Settings → Notifications now tells you how to turn email on when the instance has no mailer, and sends a test email when it has one.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.31.0",
    date: "2026-10-06",
    items: [
      {
        kind: "new",
        text: "Change the email you sign in with under Settings → Security. Doing so forgets the browsers you trusted and the devices that remembered you.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.30.5",
    date: "2026-10-06",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.30.4",
    date: "2026-10-06",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.30.3",
    date: "2026-09-22",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.30.2",
    date: "2026-09-22",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.30.1",
    date: "2026-09-22",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.30.0",
    date: "2026-09-18",
    items: [
      {
        kind: "new",
        text: "Business account: connect your bank through your own Enable Banking application, and Opusline fetches its movements every night, or when you press Sync — no more statement exports.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.29.1",
    date: "2026-09-18",
    items: [
      {
        kind: "fixed",
        text: "Income tax: a revenu fiscal de référence of 0 €, for a year with no taxable income in France (spent abroad, for instance), now saves, and Déclarations stops asking for one.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.29.0",
    date: "2026-09-18",
    items: [
      {
        kind: "new",
        text: "Income tax: copy your revenu fiscal de référence, household parts and withholding rate from your avis d'imposition into Settings. Déclarations then warns you when the versement libératoire has to be switched off, and without it the treasury sets the year's income tax aside until you mark the 2042-C PRO paid.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Déclarations: the micro-BNC ceiling reads the 83 600 € in force from 2026 instead of the former 77 700 €.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.28.4",
    date: "2026-09-18",
    items: [
      {
        kind: "improved",
        text: 'Two-factor sign-in: the code screen now says what it asks for, the code boxes span the whole card, and "Remember this browser" sits under the code, which waits for Verify instead of sending itself on the sixth digit.', // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Business account: a balance you type, with the pencil or when importing a statement, now stays the reference. Statements imported afterwards move it on with their movements instead of replacing it with the file's own figure.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: 'Subscriptions: the twelve-month receipts strip fits its column again instead of spilling past the table, and a missing receipt is now linked from the row menu ("Link the July receipt").', // i18n-ignore
      },
    ],
  },
  {
    version: "0.28.3",
    date: "2026-09-16",
    items: [
      {
        kind: "fixed",
        text: 'Two-factor sign-in: "Remember this browser" now sits above the code field, which submits on its sixth digit, so the choice is no longer skipped over. You will be asked to sign in again once after this update, and that sign-in offers it.', // i18n-ignore
      },
    ],
  },
  {
    version: "0.28.2",
    date: "2026-09-16",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.28.1",
    date: "2026-09-16",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.28.0",
    date: "2026-09-14",
    items: [
      {
        kind: "new",
        text: "Clients without missions, missions without tracked time and draft invoices can now be deleted, and deleting a transfer asks for confirmation first.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Dépenses and Déclarations: record every business expense (or read it off the PDF receipt), follow where its TVA stands with the CA3, track your subscriptions and what the compte pro debits for them, and file each month's URSSAF and CA3 — plus the year's 2042-C PRO and CFE — from figures ready to retype — and the amount safe to transfer keeps every return still owed until you mark it paid or its payment shows on the compte pro.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Change your password under Settings → Security. Doing so signs you out on every other device and forgets the browsers you trusted.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Sign-in links, client colour chips and the subscription receipt strip are now readable at normal contrast and easier to hit on a touch screen.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Restoring a backup now stops the services that write to the database first, and a failed upgrade can be rolled back cleanly.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Opening and editing the expenses and subscriptions screens no longer re-reads your whole history on every request.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "The business account, transfer and filings screens stay fast on accounts with years of history.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The annual return no longer claims the versement libératoire for months it cannot vouch for, such as a year where you turned it on partway through.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Backup archives are now written so only their owner can read them; they contain your application key and database password.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The real-charges projection on the expenses screen counts a one-off purchase once instead of as a monthly expense.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The health page now tells you the API is unreachable instead of showing an error screen, which is when you most need it.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Address suggestions close when you leave the field, a collected invoice shows its collection date right away, and a mission stays out of the week grid until it starts.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Behind a reverse proxy, one visitor's failed sign-ins no longer lock everyone out; wrong two-factor codes now count against the account across sign-ins; and an idle lock now holds through a page reload.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Marking a tax return as paid no longer makes the transferable amount jump before the statement showing the payment is imported.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The treasury breakdown now shows the money set aside for your subscriptions instead of leaving an unlabelled gap in the bar.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "A closed URSSAF period is now priced at the rate that applied when it closed, so the compte pro and the declarations screen agree on what you owe.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.27.0",
    date: "2026-09-12",
    items: [
      {
        kind: "improved",
        text: "Self-hosters who plugged Sentry in can send a test error from the /health page to check that browser reports arrive.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.26.0",
    date: "2026-09-12",
    items: [
      {
        kind: "new",
        text: "Self-hosters can plug Sentry in with two environment variables to get error reports and performance traces from both the app and the API.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.25.0",
    date: "2026-09-11",
    items: [
      {
        kind: "new",
        text: "Instance and backups, in the account menu, now says whether this instance has ever been backed up, when the last archive was taken and where it went — and when it has not, the one command that takes one.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Opusline now locks itself after half an hour away, and when your session ends: type your password to land back on the page you left, timer and all.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Every date in Opusline is now picked from a calendar that spells the day out, instead of a box that looked like it wanted digits in an order you had to guess.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.24.0",
    date: "2026-09-11",
    items: [
      {
        kind: "improved",
        text: "Dropping a PDF onto an invoice now shows how far it has got, instead of a panel that looks frozen while a 20 MB scan crosses the wire.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The URSSAF still owed for last period is priced at the rate that applied then, so an ACRE step ending no longer repriced the month you have yet to pay.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The date an invoice bears can be corrected like the others, so a send date recorded against the wrong issue date is no longer stuck behind it.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.23.1",
    date: "2026-09-11",
    items: [
      {
        kind: "improved",
        text: "The buttons in the invoice panel are the size of the ones everywhere else, instead of the smallest the design system offers.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "The invoice ledger is a real table now, so a screen reader reads each figure against its column and its client instead of as a row of bare values.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.23.0",
    date: "2026-09-11",
    items: [
      {
        kind: "new",
        text: "A mission's page now lists its activity-report months — what is reported, what is still owed, what is signed — and opens any of them in one click.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Opusline can now tidy up after you: pick a period in your billing settings and a mission nothing has happened on is finished, and a client with nothing running is archived, overnight.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "A SIRET, a French TVA number and a French phone number tidy themselves into their usual spacing when you leave the field, in your settings and on a client.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "The client and mission creation screens give the form more room, so its fields stop crowding into half the page.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "Pausing the timer, ticking a day on the CRA, marking an invoice paid, archiving a client, ticking off a deadline and deleting a document now happen on the click instead of after the round trip.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "A new client now starts on the payment terms set in your billing settings, instead of always 45 days.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The CRA screen now opens on your most recent month instead of a blank panel, and its tracked-time figures refresh as soon as you change an entry.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The week view's « Mois en cours » tile now counts the days you worked rather than how full each of them was, so a month of short days reads 9 days and not 6.8.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.22.0",
    date: "2026-09-10",
    items: [
      {
        kind: "new",
        text: "Correct an invoice's dates after the fact: the day it went out, and the day it was collected — the one that decides which period the revenue is declared in.", // i18n-ignore
      },
      {
        kind: "new",
        text: "The browser tab icon now shows whether a timer is running or paused, so a window buried behind your editor still tells you at a glance.", // i18n-ignore
      },
      {
        kind: "new",
        text: "File the invoice itself against the record of it: drop the PDF your billing tool issued into the invoice, and find it again there or in your documents, filed under the client.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "The billed period on a new invoice is now picked from a month grid in your own language, instead of the browser's own month box.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Loading placeholders are visible again on the dark theme, instead of blending into the page while a screen loads.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.21.2",
    date: "2026-09-10",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.21.1",
    date: "2026-09-10",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.21.0",
    date: "2026-09-09",
    items: [
      {
        kind: "new",
        text: "Sign in with a passkey (Touch ID, Windows Hello, a security key or your password manager) instead of a password, or use it as your second factor.", // i18n-ignore
      },
      {
        kind: "new",
        text: "Protect your account with two-factor authentication: an authenticator app, recovery codes, and the option to trust a browser for 30 days.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.20.4",
    date: "2026-09-08",
    items: [
      {
        kind: "improved",
        text: "Updated the third-party libraries Opusline is built on.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.20.3",
    date: "2026-08-31",
    items: [
      {
        kind: "fixed",
        text: "The sidebar logo sat off-center when the menu was collapsed and led to a placeholder page — it is now centered and opens the week view, and empty-state cards no longer keep dead space where a button would have been.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.20.2",
    date: "2026-08-29",
    items: [
      {
        kind: "improved",
        text: "Self-hosted instances can now close sign-ups (REGISTRATION_ENABLED=false) while always allowing the first account, login guessing is throttled per account even across IPs, and every page ships stricter browser security headers.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.20.1",
    date: "2026-08-29",
    items: [
      {
        kind: "improved",
        text: 'The app stays fast as your history grows: bank movements and invoices now load in pages with a "show older" button, screens fetch only what they display, and saving your settings no longer waits on the URSSAF barème.', // i18n-ignore
      },
    ],
  },
  {
    version: "0.20.0",
    date: "2026-08-28",
    items: [
      {
        kind: "new",
        text: "Opusline now ships as two Docker images with a compose file, so you can run it on your own server, home box or NAS in one command — backups, upgrades and TLS are written up in the self-hosting guide.",
      },
      {
        kind: "improved",
        text: "When your CFE is a guess rather than a bill you have seen, the Transfer screen now says so — the « safe to transfer » figure no longer quietly deducts an estimate the Deadlines screen labels as one.", // i18n-ignore
      },
      {
        kind: "improved",
        text: "The bank movements and mission entries tables are now real tables to a screen reader, so each figure is announced with the column it belongs to, and a reconciliation you validate no longer drops your keyboard focus.",
      },
      {
        kind: "improved",
        text: "Saving your settings no longer waits through a retry when the official barème source is slow — it saves, keeps the rates you had, and the daily refresh picks them up.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "Changing the account currency could leave an expected CFE, or a mission carrying only a reference TJM, silently relabelled in the new currency. Those amounts are now either protected or cleared with the rest.",
      },
      {
        kind: "fixed",
        text: "The light theme was hard to read: buttons, quiet labels, placeholders and the outline around every input sat below the accessibility contrast threshold. All of them are darker now, in both themes.",
      },
      {
        kind: "fixed",
        text: "The projection on a new mission set its URSSAF aside at a fixed 26 %, so an ACRE account saw a « net estimé » roughly 15 % too low. It now uses your own contribution rate and your own workday length.", // i18n-ignore
      },
      {
        kind: "fixed",
        text: "The week's billable total and the URSSAF figure on the Deadlines timeline were re-derived in the browser and could drift by a few cents from what an invoice or a declaration would say. Both now come straight from the same figures the rest of the app uses.",
      },
      {
        kind: "fixed",
        text: "Parts of the week screen stayed in French for accounts set to English — the Today button, the column headers and the non-billable toggle now follow your language.",
      },
    ],
  },
  {
    version: "0.19.0",
    date: "2026-08-28",
    items: [
      {
        kind: "new",
        text: "Déclarations page: your URSSAF and CA3 figures for the month, ready to copy into the official forms.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.18.0",
    date: "2026-08-28",
    items: [
      {
        kind: "new",
        text: "Deadlines: URSSAF, TVA and the CFE everyone forgets now have their own screen — in-app reminders, a « Prochaine échéance » tile on your week, a CFE estimated from last year's bank payment, and a calendar you can subscribe to from any calendar app.", // i18n-ignore
      },
    ],
  },
  {
    version: "0.17.0",
    date: "2026-08-21",
    items: [
      {
        kind: "new",
        text: "Transfer screen: see how much of your business account is really yours, VAT, URSSAF and buffer deducted, and record what you pay yourself.",
      },
    ],
  },
  {
    version: "0.16.0",
    date: "2026-08-21",
    items: [
      {
        kind: "new",
        text: "Every document filed on a client or a mission is now listed together on the Documents page, grouped by the one it belongs to, with a search that matches the file, its type or the client's name.",
      },
      {
        kind: "new",
        text: "Your own administrative pieces now have a home: file your Kbis, certificate, insurance, bank details and terms of sale on the new Documents page, ready for the next client who asks for them.",
      },
      {
        kind: "improved",
        text: "Client and mission pages now keep the open tab in the address bar, so a link opens on the right tab and the back button returns to the one you came from.",
      },
    ],
  },
  {
    version: "0.15.0",
    date: "2026-08-21",
    items: [
      {
        kind: "new",
        text: "Client and mission pages: the Invoices tab now lists what has been invoiced there, and opening one shows its details without leaving the page.",
      },
      {
        kind: "new",
        text: "Fixed-price missions now track their budget: set a reference TJM and the mission tells you how much of the price the time tracked has eaten, warns you before you run out, and lists what is left to invoice.",
      },
    ],
  },
  {
    version: "0.14.0",
    date: "2026-08-19",
    items: [
      {
        kind: "new",
        text: "Clients you do not charge VAT — abroad, or under reverse charge — can now be set to their own rate, which every new invoice for them starts on and you can still change invoice by invoice.",
      },
      {
        kind: "new",
        text: 'Week view: tracked time still waiting on an invoice now wears a ring, and a "Current month" tile tracks the days you have worked against the month\'s business days.',
      },
    ],
  },
  {
    version: "0.13.0",
    date: "2026-08-17",
    items: [
      {
        kind: "new",
        text: "Client and mission pages now show real figures: revenue for the year, what is still outstanding, your average payment delay, and each mission's monthly and cumulative revenue.",
      },
      {
        kind: "new",
        text: "A mission's page now lists the time tracked on it, each entry showing the quantity it bills — days on a daily mission, hours on an hourly one — and whether it is still to invoice or already covered by one. The month's tracked total appears on the mission header and beside every mission of a client.",
      },
      {
        kind: "new",
        text: "The week view now totals what the week is worth: billable time valued at each mission's rate, with the non-billable and forfait time it left out named underneath.",
      },
    ],
  },
  {
    version: "0.12.0",
    date: "2026-08-16",
    items: [
      {
        kind: "new",
        text: "Business account: import your bank statements (CSV, OFX, QIF or CAMT) to follow your balance and movements, reconcile incoming payments with invoices in one click, and see how much to set aside for VAT, URSSAF and your safety buffer.",
      },
      {
        kind: "new",
        text: "Revenue dashboard: invoiced or collected CA by month, quarter or year, with VAT collected, estimated net after URSSAF, and a breakdown by client.",
      },
    ],
  },
  {
    version: "0.11.0",
    date: "2026-08-15",
    items: [
      {
        kind: "new",
        text: "Release notes inside the app: the sidebar shows your installed version and flags unread notes; a dedicated page lists what changed in each release.",
      },
    ],
  },
  {
    version: "0.10.0",
    date: "2026-08-15",
    items: [
      {
        kind: "new",
        text: "The interface is available in English and French, driven by the language in your settings.",
      },
      {
        kind: "new",
        text: "Validation and error messages from the API arrive in your language too.",
      },
    ],
  },
  {
    version: "0.9.1",
    date: "2026-08-14",
    items: [
      {
        kind: "fixed",
        text: "Robustness fixes across the app following a code audit.",
      },
    ],
  },
  {
    version: "0.9.0",
    date: "2026-08-14",
    items: [
      {
        kind: "new",
        text: "Multi-currency support: pick your account currency and every rate, total and invoice follows it.",
      },
    ],
  },
  {
    version: "0.8.0",
    date: "2026-08-13",
    items: [
      {
        kind: "new",
        text: "CRA workflow: prepare, send and track your monthly activity report without leaving the app.",
      },
      {
        kind: "improved",
        text: "Refreshed CRA interface.",
      },
    ],
  },
];

export function unreadReleaseCount(seenVersion: string | null): number {
  return RELEASES.filter((release) =>
    isReleaseUnread(release.version, seenVersion),
  ).length;
}

const RELEASE_KIND_MESSAGES: Record<ReleaseItemKind, () => string> = {
  new: m.release_notes_kind_new,
  improved: m.release_notes_kind_improved,
  fixed: m.release_notes_kind_fixed,
};

export function releaseKindLabel(kind: ReleaseItemKind): string {
  return RELEASE_KIND_MESSAGES[kind]();
}

export const RELEASE_KIND_CLASSES: Record<ReleaseItemKind, string> = {
  new: "text-primary-text",
  improved: "text-muted-foreground",
  fixed: "text-success",
};

const RELEASE_TYPE_MESSAGES: Record<ReleaseType, () => string> = {
  major: m.release_notes_type_major,
  minor: m.release_notes_type_minor,
  patch: m.release_notes_type_patch,
};

export function releaseTypeLabel(type: ReleaseType): string {
  return RELEASE_TYPE_MESSAGES[type]();
}
