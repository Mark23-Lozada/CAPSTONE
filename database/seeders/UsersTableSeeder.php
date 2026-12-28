<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class UsersTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('users')->delete();
        
        \DB::table('users')->insert(array (
            0 => 
            array (
                'id' => 1,
                'name' => 'Test User',
                'email' => 'test@example.com',
                'email_verified_at' => '2026-12-28 01:46:31',
                'password' => '$2y$12$/xzZAe2/Rw7l6GzO0HWUNuQbCV3a23CLR9ctI6qsq/4WOnVRx7Qoy',
                'remember_token' => 'wXVB17Hk26',
                'created_at' => '2026-12-28 01:46:31',
                'updated_at' => '2026-12-28 01:46:31',
                'role' => 'user',
            ),
            1 => 
            array (
                'id' => 2,
                'name' => 'Dominic',
                'email' => 'valtaadmin@gmail.com',
                'email_verified_at' => NULL,
                'password' => '$2y$12$/Y01sdgwXRSoWspF3GOB.eDmkru6PVeF7uk9pDi60/tbYRQuFFkUi',
                'remember_token' => NULL,
                'created_at' => '2026-12-28 03:09:01',
                'updated_at' => '2026-12-28 03:09:01',
                'role' => 'user',
            ),
            2 => 
            array (
                'id' => 3,
                'name' => 'Dominic ibon',
                'email' => 'dominic@gmail.com',
                'email_verified_at' => NULL,
                'password' => '$2y$12$.lp4hPsVu3dbpOrvFnhr5ez.xlM9y6ufgObXYliiq8AIyywhIV2Lm',
                'remember_token' => NULL,
                'created_at' => '2026-12-28 03:11:36',
                'updated_at' => '2026-12-28 03:28:14',
                'role' => 'admin',
            ),
        ));
        
        
    }
}