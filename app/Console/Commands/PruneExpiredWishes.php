<?php

namespace App\Console\Commands;

use App\Services\BirthdayCycleService;
use Illuminate\Console\Command;

class PruneExpiredWishes extends Command
{
    protected $signature = 'birthday:prune-expired';

    protected $description = 'Menghapus kartu ucapan ulang tahun yang telah melewati tenggat 1 minggu';

    public function handle(BirthdayCycleService $service): int
    {
        $deleted = $service->pruneExpired();
        $this->info("Berhasil membersihkan {$deleted} ucapan yang melewati tenggat.");

        return self::SUCCESS;
    }
}
