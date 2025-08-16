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
        Schema::create('carnets', function (Blueprint $table) {
            $table->id();

            $table->string("semestre")->nullable();
            $table->integer("nImpreso")->default(1);
            $table->string("razon", 50)->nullable();
            $table->date("ultimaFechaEntrega");
            $table->string("estado")->default('No impreso');
            $table->foreignId("titular_id");
            $table->foreign("titular_id")->references("id")->on("titulares")->onDelete('cascade');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('carnets');
    }
};
