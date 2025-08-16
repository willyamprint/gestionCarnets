<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

use App\Http\Controllers\CampusController;
use App\Http\Controllers\CarnetController;
use App\Http\Controllers\ProgramaController;
use App\Http\Controllers\TitularController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CampusProgramaController;


Route::prefix('auth')->group(function(){ 
    Route::post("login",[AuthController::class,"login"]);
    Route::post("registrar",[AuthController::class,"registrar"]);
});

Route::middleware(['auth:sanctum'])->group(function () {
    
    Route::apiResource("carnet", CarnetController::class)->middleware('auth:sanctum');
    Route::apiResource("campus", CampusController::class)->middleware('auth:sanctum');
    Route::apiResource("programa", ProgramaController::class)->middleware('auth:sanctum');
    Route::apiResource("titular", TitularController::class)->middleware('auth:sanctum');
    Route::apiResource("user", UserController::class)->middleware('auth:sanctum');
    Route::apiResource("campusPrograma", CampusProgramaController::class)->middleware('auth:sanctum');

    Route::put('/carnets/marcarimpreso/{documento}', [CarnetController::class, 'marcarImpreso']);
    Route::get('/carnets/buscar/{documento}', [CarnetController::class, 'buscarPorDocumento']);
    Route::put('/validarfoto/{id}', [TitularController::class, 'validarFoto']);

});

Route::post('/verificardocumento', [TitularController::class, 'verificarDocumento']);
Route::get('carnetTitular/{id}', [CarnetController::class, 'getCarnetTitular']);

Route::post('/carnetduplicado', [CarnetController::class, 'getCarnetDuplicado']);

Route::post('subir-foto/{id}', [TitularController::class, 'subirFoto']);

