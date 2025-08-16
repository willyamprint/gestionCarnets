<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampusPrograma extends Model
{
    public $timestamps = false;
    public $fillable = [
        'campus_id',
        'programa_id',
    ];
    protected $table = 'campus_programa';

    public function campus()
    {
        return $this->belongsTo(Campus::class);
    }

    public function programa()
    {
        return $this->belongsTo(Programa::class);
    }

    public function titulares()
    {
        return $this->hasMany(Titular::class);
    }
}
