<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RoleBasedAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_to_login_from_admin_pages(): void
    {
        $this->get(route('admin.dashboard'))
            ->assertRedirect(route('login'));
    }

    public function test_user_cannot_open_admin_pages(): void
    {
        $user = User::factory()->create()->fresh();
        $this->assertSame(UserRole::User, $user->role);

        $this->actingAs($user)
            ->get(route('admin.dashboard'))
            ->assertForbidden();
    }

    public function test_admin_can_open_admin_dashboard(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => UserRole::Admin])->save();

        $this->actingAs($admin)
            ->get(route('admin.dashboard'))
            ->assertOk()
            ->assertSee('Admin dashboard');
    }

    public function test_public_registration_is_unavailable(): void
    {
        $this->get('/register')->assertNotFound();
        $this->post('/register')->assertNotFound();
    }

    public function test_profile_update_cannot_change_user_role(): void
    {
        $user = User::factory()->create()->fresh();

        $response = $this->actingAs($user)
            ->patch(route('user.profile.update'), [
                'name' => 'Updated User',
                'email' => $user->email,
                'role' => 'admin',
            ]);
        $response->assertRedirect(route('user.profile.edit'));

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'Updated User',
            'role' => UserRole::User->value,
        ]);
    }

    public function test_login_redirects_admin_and_user_to_their_own_dashboards(): void
    {
        $user = User::factory()->create(['password' => 'correct-horse-battery']);
        $admin = User::factory()->create(['password' => 'correct-horse-battery']);
        $admin->forceFill(['role' => UserRole::Admin])->save();

        $this->post(route('login.store'), [
            'email' => $user->email,
            'password' => 'correct-horse-battery',
        ])->assertRedirect(route('user.dashboard'));

        auth()->logout();

        $this->post(route('login.store'), [
            'email' => $admin->email,
            'password' => 'correct-horse-battery',
        ])->assertRedirect(route('admin.dashboard'));
    }
}
