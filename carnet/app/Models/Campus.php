<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Programa;
use App\Models\Carnet;

class Campus extends Model
{
    public $timestamps = false;
    public $fillable = ['nombre'];


    public function programas() {
        return $this->belongsToMany(Programa::class, 'campus_programa');
    }

   public function titulares() {
        return $this->hasManyThrough(Titular::class,CampusPrograma::class,'campus_id','campus_programa_id','id','id');
    }
}

