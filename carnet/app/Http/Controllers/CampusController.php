<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Campus;
use App\Models\Programa;

class CampusController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {   try{
            $campuses = Campus::all();
            return response()->json(['campuses' =>  $campuses], 200);
        }catch(\Exception $e){
            return response()->json([
            'error' => "se presento un error al consultar los campuses",
            'message'=> $e->getMessage()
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
            if($user->rol->nombre != "admin"){
                return response()->json([
                    "message" => "rol no autorizado para crear el campus"
                ], 401);
            }
            $campus = Campus::create([
                "nombre" => $request->nombre,
            ]);
            return response()->json(["campus" => $campus], 201);
        }catch(\Exception $e){
            return response()->json([
                'error' => "error al crear el campus",
                'message' => $e->getMessage()
            ], 500);
            
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(String $id)
    {   try{
            $campus = Campus::with("programas")->find($id);
            return response()->json(['campus' => $campus,'rol' => $user->rol->nombre],200);
        }catch(\Exeption $e){
            return response()->json([
                'error' => "ocurrio un error al realizar la consulta del campus",
                'message' => $e->getMessage()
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
                    "message" => "rol no autorizado para actualizar campus"
                ], 401);
            }
            $campus = Campus::find($id);
            if(!$campus){
                return response()->json([
                    "error" => "id no encontado, verifique para poder actualizar el campus"
                ], 404);
            }
            $campus->update($request->all());
            return response()->json(["campus" => $campus], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "error al actualizar el campus",
                "message" => $e->getMessage()
            ], 500); 
        }
        
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            
            $user = auth()->user();
            if($user->rol->nombre != 'admin'){
                return response()->json([
                    "message" => "rol no autorizado para eliminar el campus"
                ], 401);
            }
            $campus = Campus::find($id);
            if(!$campus){
                return response()->json([
                    "error" => "id no encontado, verifique para eliminar el campus"
                ], 404);
            }
            $campus->delete();
            return response()->json(["campus" => $campus, 
            "message"=>"se elimino el campus correctamente"
            ], 200);
        } catch (\Throwable $e) {
            return response()->json(["message"=>"Can't delete record","error"=>$e->getMessage()], 500);
        }
    }
}
