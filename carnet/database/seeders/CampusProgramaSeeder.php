<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use App\Models\Campus;
use App\Models\Programa;
use App\Models\CampusPrograma;

class CampusProgramaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $campus1 = Campus::where('nombre', 'bucaramanga')->first();
        $campus2 = Campus::where('nombre', 'barrancabermeja')->first();
        $campus3 = Campus::where('nombre', 'san gil')->first();

        $programa1 = Programa::where('nombre', 'administracion de empresas')->first(); 
        $programa2 = Programa::where('nombre', 'comunicacion social')->first();  
        $programa3 = Programa::where('nombre', 'criminalistica')->first();
        $programa4 = Programa::where('nombre', 'derecho')->first();  
        $programa5 = Programa::where('nombre', 'diseño grafico')->first();
        $programa6 = Programa::where('nombre', 'diseño industrial')->first();
        $programa7 = Programa::where('nombre', 'ingenieria civil')->first();
        $programa8 = Programa::where('nombre', 'ingenieria de sistemas')->first();
        $programa9 = Programa::where('nombre', 'ingenieria electronica')->first();
        $programa10 = Programa::where('nombre', 'ingenieria industrial')->first();
        $programa11 = Programa::where('nombre', 'negocios internacionales')->first();
        $programa12 = Programa::where('nombre', 'psicologia')->first();
        $programa13 = Programa::where('nombre', 'publicidad y marketing digital')->first();
        $programa14 = Programa::where('nombre', 'licenciatura en educacion infantil')->first();
        $programa15 = Programa::where('nombre', 'licenciatura en literatura y lengua castellana')->first();
        $programa16 = Programa::where('nombre', 'contaduria publica')->first();
 


        $programa1->campuses()->attach([$campus1->id, $campus2->id, $campus3->id]);
        $programa2->campuses()->attach([$campus1->id]);
        $programa3->campuses()->attach([$campus1->id]);
        $programa4->campuses()->attach([$campus1->id, $campus2->id, $campus3->id]);
        $programa5->campuses()->attach([$campus1->id]);
        $programa6->campuses()->attach([$campus1->id]);
        $programa7->campuses()->attach([$campus1->id]);
        $programa8->campuses()->attach([$campus1->id, $campus2->id]);
        $programa9->campuses()->attach([$campus1->id]);
        $programa10->campuses()->attach([$campus1->id, $campus2->id, $campus3->id]);
        $programa11->campuses()->attach([$campus1->id]);
        $programa12->campuses()->attach([$campus1->id, $campus2->id, $campus3->id]);
        $programa13->campuses()->attach([$campus1->id]);
        $programa14->campuses()->attach([$campus1->id]);
        $programa15->campuses()->attach([$campus1->id]);
        $programa16->campuses()->attach([$campus3->id]);
    }
}
