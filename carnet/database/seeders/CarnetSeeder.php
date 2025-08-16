<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CarnetSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table("carnets")->insert([
            ["titular_id"=>1, "semestre"=>"1","nImpreso"=>"1","razon"=>"Nuevo","ultimaFechaEntrega"=>"2024-07-15","estado"=>"No impreso"],
            ["titular_id"=>2, "semestre"=>"2","nImpreso"=>"1","razon"=>"Nuevo","ultimaFechaEntrega"=>"2024-07-19", "estado"=>"No impreso" ],
            ["titular_id"=>3, "semestre"=>"3","nImpreso"=>"1","razon"=>"Nuevo","ultimaFechaEntrega"=>"2025-01-06", "estado"=>"No impreso"],
            ["titular_id"=>4, "semestre"=>"4","nImpreso"=>"1","razon"=>"Nuevo","ultimaFechaEntrega"=>"2025-01-26", "estado"=>"No impreso"],
            ["titular_id"=>5, "semestre"=>"5","nImpreso"=>"1","razon"=>"Nuevo","ultimaFechaEntrega"=>"2025-01-26", "estado"=>"No impreso" ],
            ["titular_id"=>6, "semestre"=>"1","nImpreso"=>"1","razon"=>"Nuevo","ultimaFechaEntrega"=>"2025-01-26", "estado"=>"No impreso"],
        ]);
    }
}
