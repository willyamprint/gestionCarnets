<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Campus;
use App\Models\Carnet;
use App\Models\Titular;

class Programa extends Model
{
    public $timestamps = false;
    public $fillable = ["nombre"];


    public function campuses() {
        return $this->belongsToMany(Campus::class, 'campus_programa');
    }

    public function titulares() {
        return $this->hasManyThrough(Titular::class,CampusPrograma::class,'campus_id','campus_programa_id','id','id');
    }
}
