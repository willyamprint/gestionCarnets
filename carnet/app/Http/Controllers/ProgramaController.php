<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Programa;




class ProgramaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {   try{
            $programa = Programa::all();  
            return response()->json(["programa" => $programa], 200);
        }catch(\Exeption $e) {
            return response()->json([
                "error" => "hubo un error al mostrar los programas",
                "message" => $e->getMessage()
            ], 500);
        
        }
        
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {   
        try{

            $user = auth()->user();
            if($user->rol->nombre != 'admin'){
                return response()->json([
                    "message" => "rol no autorizado para crear programas"
                ]);
            }
            $programa = Programa::create([
            "nombre" =>$request->nombre,
            "campus_id" =>$request->campus_id
            ]);
            return response()->json([
                "programa" => $programa,
                "message" => "programa creado correctamente"
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se creo el programa",
                "message" => $e->getMessage()
            ], 500);
        }
       
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
         try{
            $programa = Programa::find($id);
            if(!$programa){
            return response()->json([
                "error" => "no se encontro el id del programa"
            ], 404);
            }
            return response()->json(["programa" => $programa], 200);
        }catch(\Exception $e) {
            return response()->json([
                "error" => "hubo un error al consultar el programa",
                "message" => $e->getMessage()
            ], 500);
        }
    }

    
    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {   
        try{

            $user = auth()->user();
            if($user->rol->nombre != 'admin'){
                return response()->json([
                    "message" => "rol no autorizado para editar el programa"
                ]);
            }
            $programa = Programa::find($id);
            if(!$programa){
                return response()->json([
                    "error" => "No se encontro el id del programa"
                ], 404);
            }
            $programa->update($request->all());
            return response()->json(["programa" => $programa, 
            "message" => "programa actualizado correctamente"
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se actualizo el programa",
                "message" => $e->getMessage()
            ], 500);
        }
        
        
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try{

            $user = auth()->user();
            if($user->rol->nombre != 'admin'){
                return response()->json([
                    "message" => "rol no autorizado para eliminar el programa"
                ], 401);
            }
            $programa = Programa::find($id);
            if(!$programa){
                return response()->json([
                    "error" => "id no encontrado"
                ], 404);
            }
            $programa->delete();
            return response()->json([
                "message" => "se elimino el programa correctamente",
                "programa" => $programa
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se elimino el programa",
                "message" => $e->getMessage()
            ], 500);
        }
    }
}
