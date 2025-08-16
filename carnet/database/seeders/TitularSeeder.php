<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TitularSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("titulares")->insert([
            ["nombre"=>"José Luis", "apellido"=>"Rodríguez", "documento"=>"1234567", "cargo"=>"estudiante","foto"=>"imagen.png", "estado_foto" => "pendiente","celular"=>"3221876578","campus_programa_id"=>"1"],
            ["nombre"=>"María ", "apellido"=>"del Carmen Gómez", "documento"=>"135694532","cargo"=>"estudiante", "foto"=>"imagen.png", "estado_foto" => "pendiente","celular"=>"300874893", "campus_programa_id"=>"1"],
            ["nombre"=>"Juan Carlos ", "apellido"=>"Ramírez", "documento"=>"677455445", "cargo"=>"estudiante","foto"=>"imagen.png","estado_foto" => "pendiente", "celular"=>"3213454565", "campus_programa_id"=>"1"],
            ["nombre"=>"Ana Isabel Torres", "apellido"=>"Ramírez", "documento"=>"5678756546","cargo"=>"estudiante", "foto"=>"imagen.png", "estado_foto" => "pendiente","celular"=>"32345678976", "campus_programa_id"=>"1"],
            ["nombre"=>"Luis Fernando ", "apellido"=>"Martínez", "documento"=>"51234567", "cargo"=>"estudiante","foto"=>"imagen.png", "estado_foto" => "pendiente","celular"=>"323469876", "campus_programa_id"=>"1"],
            ["nombre"=>"william ", "apellido"=>"gonzalez", "documento"=>"12345", "cargo"=>"estudiante","foto"=>"", "celular"=>"323469876","estado_foto" => "pendiente", "campus_programa_id"=>"1"],
        ]);
    }
}
