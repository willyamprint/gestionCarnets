<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Rol;


use Database\Seeders\RolSeeder;
use Database\Seeders\UserSeeder;
use Database\Seeders\CampusSeeder;
use Database\Seeders\ProgramaSeeder;
use Database\Seeders\CarnetSeeder;
use Database\Seeders\TitularSeeder;
use Database\Seeders\CampusProgramaSeeder;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call([

            RolSeeder::class,
            UserSeeder::class,
            CampusSeeder::class,
            ProgramaSeeder::class,
            CampusProgramaSeeder::class,
            TitularSeeder::class,
            CarnetSeeder::class,
            
        ]);
    }
}
