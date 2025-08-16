<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('titulares', function (Blueprint $table) {
            $table->id();
            $table->string("nombre");
            $table->string("apellido");
            $table->BigInteger("documento");
            $table->string("cargo");
            $table->string("foto")->nullable();
            $table->string("estado_foto")->default('pendiente');
            $table->BigInteger("celular");
            $table->unsignedBigInteger('campus_programa_id')->nullable();
            $table->foreign('campus_programa_id')->references('id')->on('campus_programa')->onDelete('cascade');
            $table->unsignedBigInteger('campus_id')->nullable();
            $table->foreign('campus_id')->references('id')->on('campuses')->onDelete('cascade');
        });
    }   

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('titulares');
    }
};
