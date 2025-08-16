<?php

namespace Database\Seeders;
use App\Models\User;


use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create(["name" => "admin", /*"email" => "admin@correo.com", */ "password" => "12345", "rol_id" => "1"]);
        User::create(["name" => "soporte", /* "email" => "soporte@correo.com", */ "password" => "12345", "rol_id" => "2"]);
        User::create([ "name" => "estudiante", /*"email" => "estudiante@correo.com", */ "password" => "12345", "rol_id" => "3"]);

        // User::create(["name" => "jose",  "password" => "12345", "rol_id" => "3"]);
        // User::create(["name" => "maria",  "password" => "12345", "rol_id" => "3"]);
        // User::create(["name" => "juan",  "password" => "12345", "rol_id" => "3"]);
        // User::create(["name" => "ana",  "password" => "12345", "rol_id" => "3"]);
        // User::create(["name" => "luis",  "password" => "12345", "rol_id" => "3"]);


    }
}

