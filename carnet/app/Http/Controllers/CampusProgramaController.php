<?php

namespace App\Http\Controllers;
use App\Models\CampusPrograma;

use Illuminate\Http\Request;

class CampusProgramaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try{
            $campusPrograma = CampusPrograma::with(['campus', 'programa'])->get();
            return response()->json($campusPrograma, 200);

        }catch(\Exception $e){
            return response()->json(['message' => 'Error al obtener los campus_programa', 'error' => $e->getMessage()], 500);
        }
    }
}
