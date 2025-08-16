<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProgramaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("programas")->insert([
            ["nombre"=>"administracion de empresas"],
            ["nombre"=>"comunicacion social"],
            ["nombre"=>"criminalistica"],
            ["nombre"=>"derecho"],
            ["nombre"=>"diseño grafico"],
            ["nombre"=>"diseño industrial"],
            ["nombre"=>"ingenieria civil"],
            ["nombre"=>"ingenieria de sistemas"],
            ["nombre"=>"ingenieria electronica"],
            ["nombre"=>"ingenieria industrial"],
            ["nombre"=>"negocios internacionales"],
            ["nombre"=>"psicologia"],
            ["nombre"=>"publicidad y marketing digital"],
            ["nombre"=>"licenciatura en educacion infantil"],
            ["nombre"=>"licenciatura en literatura y lengua castellana"],
            ["nombre"=>"contaduria publica"],

        ]);
    }
}
