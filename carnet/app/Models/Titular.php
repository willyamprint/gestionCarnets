<?php

namespace App\Models;
 use App\Models\Carnet;
 use App\Models\Programa;
 use App\Models\Campus;
 use App\Models\CampusPrograma;



use Illuminate\Database\Eloquent\Model;

class Titular extends Model
{
    public $timestamps = false;
    public $fillable = [
        "nombre", 
        "apellido", 
        "documento",
        "cargo",
        "foto",
        "estado_foto", 
        "celular",
        "campus_programa_id",
        "campus_id",
    ];

    protected $table = 'titulares';

    public function carnet(){
        return $this->belongsTo(Carnet::class,'id', 'titular_id');
    }

    public function campus(){
        return $this->belongsTo(Campus::class, 'campus_id');
    }

    public function campusPrograma() {
        return $this->belongsTo(CampusPrograma::class, 'campus_programa_id');
    }

    // public function getCampusAttribute(){
    //     return $this->campusPrograma ? $this->campusPrograma->campus : null;
    // }

    public function getProgramaAttribute(){
        return $this->campusPrograma ? $this->campusPrograma->programa : null;
    }

    public function getCampusFromProgramaAttribute(){
    return $this->campusPrograma ? $this->campusPrograma->campus : null;
}


}
