<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Titular;

class Carnet extends Model
{
    
    public $timestamps = false;
    public $fillable = [
    'titular_id',
    'semestre', 
    'nImpreso', 
    'razon', 
    'ultimaFechaEntrega',
    'estado', 
    'user_id'
    ];


    public function titular(){
        return $this->belongsTo(Titular::class);
    }
}
