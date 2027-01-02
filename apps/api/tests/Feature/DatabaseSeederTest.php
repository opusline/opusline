<?php

declare(strict_types=1);

use App\Domain\Cra\Actions\DescribeCra;
use App\Domain\Cra\Calendar\FrenchHolidays;
use App\Domain\Cra\Enums\CraStatus;
use App\Domain\Invoices\Enums\InvoiceSource;
use App\Domain\Invoices\Enums\InvoiceStatus;
use App\Domain\Invoices\Enums\QuoteStatus;
use App\Domain\Invoices\Models\DocumentEmail;
use App\Domain\Users\Models\User;
use Carbon\CarbonImmutable;
use Database\Seeders\VolumeSeeder;

test('seeds a demo portfolio for the test user', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();

    expect($user->clients)->toHaveCount(5)
        ->and($user->missions)->toHaveCount(4)
        ->and($user->timeEntries)->not->toBeEmpty()
        ->and($user->clients->every(fn ($client): bool => $client->slug !== ''))->toBeTrue();
});

test('seeds a sent CRA so the comptes rendus screen has both piles', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $cra = $user->cras()->with(['days', 'mission'])->firstOrFail();

    $holidays = new FrenchHolidays()->between($cra->month->startOfMonth(), $cra->month->endOfMonth());

    expect($cra->status)->toBe(CraStatus::Sent)
        ->and($cra->mission->name)->toBe('Callisto front')
        ->and($cra->month->toDateString())->toBe(CarbonImmutable::today()->startOfMonth()->subMonth()->toDateString())
        ->and($cra->days)->not->toBeEmpty()
        ->and($cra->days->every(
            fn ($day): bool => ! $day->date->isWeekend(),
        ))->toBeTrue()
        ->and($cra->days->every(
            fn ($day): bool => ! isset($holidays[$day->date->toDateString()]),
        ))->toBeTrue()
        // The two seeders write to the same mission, and the recent-entries walk must
        // stop at the month boundary — otherwise it double-books days the CRA already
        // reports and the demo account opens on a CRA that contradicts its own tracked
        // time.
        ->and(app(DescribeCra::class)->handle($cra)->differenceDays)->toBe(0.0);
});

test('seeds a running timer so the topbar chip has something to render', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $timer = $user->runningTimer()->with('mission')->firstOrFail();

    expect($timer->isPaused())->toBeFalse()
        ->and($timer->elapsedSeconds())->toBeGreaterThanOrEqual(7_000)
        ->and($timer->mission->name)->toBe('Lunaprint maintenance');
});

test('seeds an invoice ladder in every state the screens know', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $invoices = $user->invoices()->get();

    $issued = $invoices->where('status', '!==', InvoiceStatus::Draft);

    expect($invoices->where('status', InvoiceStatus::Paid))->toHaveCount(6)
        ->and($invoices->where('status', InvoiceStatus::Sent))->toHaveCount(2)
        ->and($invoices->where('status', InvoiceStatus::Draft))->toHaveCount(1)
        // References are unique and assigned in issue order, drafts stay blank.
        ->and($issued->every(fn ($invoice): bool => $invoice->number !== null))->toBeTrue()
        ->and($issued->pluck('number')->unique())->toHaveCount($issued->count())
        ->and($invoices->where('status', InvoiceStatus::Draft)->every(
            fn ($invoice): bool => $invoice->number === null,
        ))->toBeTrue();
});

test('prices last month invoice from its own tracked time and links it', function (?string $today): void {
    if ($today !== null) {
        $this->travelTo(CarbonImmutable::parse($today));
    }

    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $craMonth = CarbonImmutable::today()->startOfMonth()->subMonth();
    $invoice = $user->invoices()
        ->where('period_start', $craMonth->toDateString())
        ->sole();

    expect($invoice->status)->toBe(InvoiceStatus::Sent)
        ->and($invoice->timeEntries()->count())->toBeGreaterThan(0)
        // Nothing from the CRA month is left dangling as still to invoice.
        ->and($user->timeEntries()
            ->where('mission_id', $invoice->mission_id)
            ->whereNull('invoice_id')
            ->whereBetween('date', [$craMonth->toDateString(), $craMonth->endOfMonth()->toDateString()])
            ->count())->toBe(0);
})->with([
    'today' => [null],
    // subMonth from the 30th overflows past February — the day the CRA seeder
    // and the invoice seeder used to disagree about which month is "last".
    'a month-end day' => ['2026-03-30'],
]);

test('the demo account opens the Revenus screen on real figures', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();

    $revenue = $this->actingAs($user)
        ->getJson('/api/revenue')
        ->assertOk()
        ->assertJsonPath('fellBack', false)
        // The persona is VAT-liable, so the TVA card has something to say.
        ->assertJsonPath('vat.rateBp', 2_000)
        ->json();

    expect($revenue['total']['amount'])->toBeGreaterThan(0)
        ->and($revenue['previous']['changeBp'])->not->toBeNull();
});

test('the demo account opens the Virement screen on real figures', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();

    $treasury = $this->actingAs($user)
        ->getJson('/api/treasury')
        ->assertOk()
        // Read off the seeded relevé, not derived from the movements alone.
        ->assertJsonPath('balance.source', 1)
        // The salary taken since the relevé closed is still waiting on one.
        ->assertJsonPath('pendingTransfers.amount', 80_000)
        ->assertJsonPath('transfers.0.reflectedInBalance', false)
        ->assertJsonPath('transfers.1.reflectedInBalance', true)
        ->json();

    expect($treasury['transferable']['amount'])->toBeGreaterThan(0)
        ->and($treasury['provisions']['total']['amount'])->toBeGreaterThan(0);
});

test('the demo account flags exactly one late invoice', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();

    $this->actingAs($user)
        ->getJson('/api/invoices/summary')
        ->assertOk()
        ->assertJsonPath('counts.late', 1);
});

test('seeds time on a non-billable mission so the week grid shows one', function (): void {
    freezeTodayAtUtcNoon();
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $nonBillable = $user->missions()
        ->whereNull('rate_cents')
        ->with('timeEntries')
        ->firstOrFail();

    expect($nonBillable->timeEntries)->not->toBeEmpty()
        ->and($nonBillable->timeEntries->every(
            fn ($entry): bool => $entry->note !== null,
        ))->toBeTrue()
        ->and($nonBillable->timeEntries->every(
            fn ($entry): bool => $entry->billable === false,
        ))->toBeTrue();
});

test('seeds three months of expenses across every TVA treatment', function (): void {
    $this->seed();

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $expenses = $user->expenses;

    expect($expenses->count())->toBeGreaterThanOrEqual(12)
        ->and($expenses->pluck('vat_treatment')->unique())->toHaveCount(3)
        ->and($expenses->every(fn ($expense): bool => $expense->spent_on->lessThanOrEqualTo(CarbonImmutable::today())))->toBeTrue()
        ->and($expenses->every(fn ($expense): bool => $expense->amount_ht_cents->lessThanOrEqual($expense->amount_ttc_cents)))->toBeTrue();
});

test('the volume seeder puts three years of history behind the demo account', function (): void {
    $this->seed(VolumeSeeder::class);

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $firstMonth = CarbonImmutable::today()->startOfMonth()->subMonths(VolumeSeeder::MONTHS)->toDateString();

    expect($user->bankMovements()->min('booked_on'))->toBe($firstMonth)
        ->and($user->timeEntries()->min('date'))->toStartWith(substr($firstMonth, 0, 7))
        ->and($user->expenses()->min('spent_on'))->toStartWith(substr($firstMonth, 0, 7));
});

test('the volume seeder closes its history on the balance the demo relevé opens on', function (): void {
    $this->seed(VolumeSeeder::class);

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    [$demo, $lastOfHistory] = $user->bankStatements()->orderByDesc('period_start')->take(2)->get()->all();
    $demoOpeningCents = (int) $demo->closing_balance_cents?->getAmount() - (int) $demo->movements()->sum('amount_cents');

    expect((int) $lastOfHistory->closing_balance_cents?->getAmount())->toBe($demoOpeningCents);
});

test('the volume seeder numbers every invoice in issue order', function (): void {
    $this->seed(VolumeSeeder::class);

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $numbers = $user->invoices()
        ->where('status', '!=', InvoiceStatus::Draft)
        ->orderBy('issued_on')
        ->orderBy('id')
        ->pluck('number')
        ->all();

    expect($numbers)->not->toContain(null)
        ->and($numbers)->toBe(collect($numbers)->sort(SORT_NATURAL)->values()->all())
        ->and(array_unique($numbers))->toHaveCount(count($numbers));
});

test('the volume seeder leaves the screens it exists for answering', function (string $endpoint): void {
    $this->seed(VolumeSeeder::class);

    $user = User::query()->where('email', 'test@example.com')->firstOrFail();

    $this->actingAs($user)->getJson($endpoint)->assertOk();
})->with(['/api/bank', '/api/treasury', '/api/declarations', '/api/deadlines']);

test('the demo account can validate an invoice to a client of its own', function (): void {
    $this->seed();
    $user = User::query()->where('email', 'test@example.com')->firstOrFail();
    $nordlys = $user->clients()->where('name', 'Nordlys')->sole();

    $id = $this->actingAs($user)->postJson('/api/invoicing/invoices', draftPayloadFor($nordlys))->assertCreated()->json('invoice.id');

    $this->actingAs($user)->postJson("/api/invoicing/invoices/{$id}/issue")->assertOk();
});

test('the volume seeder writes quotes, invoices, credit notes and e-mails in Opusline', function (): void {
    $this->seed(VolumeSeeder::class);
    $user = User::query()->where('email', 'test@example.com')->firstOrFail();

    $written = $user->invoices()->where('source', InvoiceSource::Opusline)->with('lines')->get();
    $quotes = $user->quotes()->get();

    expect($written->count())->toBeGreaterThanOrEqual(24)
        ->and($written->every(fn ($invoice): bool => $invoice->lines->isNotEmpty() && $invoice->seller_snapshot !== null))->toBeTrue()
        ->and($user->creditNotes()->count())->toBeGreaterThanOrEqual(4)
        ->and($user->creditNotes()->pluck('number')->every(fn (string $number): bool => str_starts_with($number, 'A-20')))->toBeTrue()
        ->and($quotes->map(fn ($quote): int => $quote->status->value)->unique()->sort()->values()->all())->toBe([QuoteStatus::Sent->value, QuoteStatus::Accepted->value, QuoteStatus::Refused->value])
        ->and(DocumentEmail::query()->where('user_id', $user->id)->count())->toBeGreaterThanOrEqual($written->count() + $quotes->count());
});

test('the volume seeder pays a credited invoice only what is left due', function (): void {
    $this->seed(VolumeSeeder::class);
    $user = User::query()->where('email', 'test@example.com')->firstOrFail();

    $credited = $user->invoices()->whereHas('creditNotes')->withPaymentFigures()->get();

    expect($credited)->not->toBeEmpty()
        ->and($credited->every(fn ($invoice): bool => $invoice->balanceDue()->isZero()))->toBeTrue();
});
