<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rol extends Model
{
    public $timestamps = false;
    public $fillable = ["nombre"];

    public $table = 'rols';

    public function users(){
        return $this->hasMany(User::class);
    }
}
