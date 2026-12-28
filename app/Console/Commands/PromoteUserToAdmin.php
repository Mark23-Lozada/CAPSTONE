<?php

namespace App\Console\Commands;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Console\Command;

class PromoteUserToAdmin extends Command
{
    protected $signature = 'user:promote-admin {email : The email address of the existing user}';

    protected $description = 'Promote an existing user to the admin role';

    public function handle(): int
    {
        $user = User::query()->where('email', $this->argument('email'))->first();

        if (! $user) {
            $this->error('No user was found with that email address.');

            return self::FAILURE;
        }

        $user->forceFill(['role' => UserRole::Admin])->save();

        $this->info("{$user->email} now has the admin role.");

        return self::SUCCESS;
    }
}
