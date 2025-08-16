<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\User;
use App\Models\Rol;


class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {   
        try{
            $user = User::all();
            return response()->json([
            "user" => $user
        ], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se pudo mostrar a los usuarios",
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
            $user = User::create([
            "name" => $request->name,
            // "email" => $request->email,
            "password" => $request->password,
            "rol_id" => $request->rol_id
            ]);
            return response()->json([
            "user" => $user,
            "message" => "se creo el usuario correctamente"
            ]);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se creo el usuario",
                "message" => $e->getMessage()
            ]);
        }
        
    }


   

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {   
        try{
            $user = User::find($id);
            if(!$user){
                return response()->json([
                    "error" => "no se encontro el id del usuario"
                ]);
            }
            return response()->json(["user" => $user]);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se pudo mostrar el usuario",
                "message"=> $e->getMessage()
            ]);
        }
        
    }

   

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {   
        try{
            $user = User::find($id);
            if(!$user){
            return response()->json([
                "error" => "no encontro el id del usuario"
            ]);
            }
            $user->update($request->all());
            return response()->json([
            "user" => $user
            ]);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se puedo actualizar el usuario",
                "message"=> $e->getMessage()
            ]);
        }
        

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try{
            $user = User::find($id);
            if(!$user){
                return response()->json([
                    "error" => "no se encontro el id del usuario",
                ]);
            }
            $user->delete();
            return response()->json([
                "user" => $user,
                "message" => "se elimino correctamente el usuario"
            ]);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se elimino el usuario",
                "message" => $e->getMessage()
            ]);
        }
    }
}
