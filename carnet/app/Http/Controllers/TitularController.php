<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Titular;
use App\Models\Campus;
use App\Models\Programa;



class TitularController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {   
        try{
            $user = auth()->user();
            if($user->rol->nombre == 'estudiante'){
                return response()->json([
                    "message" => "rol no autorizado para ver los titulares"
                ],401);
            }
            $titulares = Titular::with("campus", "programa")->get();
            return response()->json(["titulares" => $titulares], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "Ocurrio un error al consultar a los titularea",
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
            if($user->rol->nombre == 'admin'){
                $titular = Titular::create([
                "nombre" => $request->nombre,
                "apellido" => $request->apellido, 
                "documento" => $request->documento,
                "foto" => $request->foto, 
                "celular" => $request->celular, 
                "campus_id" => $request->campus_id, 
                "programa_id" => $request->programa_id,
                "user_id" => $request->user_id
                ]);
            }
        return response()->json(["titular" => $titular], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se creo el titular",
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

            $user = auth()->user();
            if($user->rol->nombre == 'estudiante'){
                return response()->json([
                    "message" => "rol no autorizado para ver el titular"
                ], 401);
            }
            $titular = Titular::with("campus", "programa")->get()->find($id);
            if(!$titular){
                return response()->json([
                    "error" => "No se encontro el id del titular"
                ], 404);
            }
            return response()->json(["titular" => $titular], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "error no se pudo mostrar al titular",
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
            if($user->rol->nombre == 'admin'){
                $titular = Titular::find($id);
                if(!$titular){
                    return response()->json([
                    "error" => "no se encontro el id del titular"
                    ], 404);
                }
             $titular->update($request->all());
                return response()->json([
                "titular" => $titular,
                "message" => "se actualizo correctamente el titular"
                ], 200);
            }
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se actualizo al titular",
                "message" => $e->getMensagge()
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
            if($user->nombre->rol == 'admin'){
                $titular = Titular::find($id);
                if(!$titular){
                return response()->json(["No se encontro el id del titular"], 404);
                }
                $titular->delete();
                    return response()->json([
                    "titular" => $titular,
                    "message" => "se elimino correctamente al titular"
                ], 200);
            } 
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se actualizo el titular",
                "message" => $e->getMessage()
            ], 500);
        }
    }


    public function subirFoto(String $id, Request $request)
    {  
        try {
            $request->validate([
                'foto' => 'required|image|mimes:jpeg,png,jpg'
            ]);

            $titular = Titular::findOrFail($id);

            $extension = $request->file('foto')->getClientOriginalExtension();
            $nombreFoto = $titular->documento . '.' . $extension;

            $ruta = $request->file('foto')->storeAs('fotos', $nombreFoto, 'public');

            $titular->foto = 'fotos/' . $nombreFoto;
            $titular->save();

            return response()->json([
                'message' => 'Foto subida correctamente',
                'foto_url' => asset('storage/' . $titular->foto)
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Ocurrió un error al subir la foto',
                'message' => $e->getMessage()
            ], 500);
        }
    }


    public function verificarDocumento(Request $request){
        $request->validate([
            'nombre' => 'required|string',
            'documento' => 'required|string',
        ]);

        $titular = Titular::where('documento', $request->documento)->first();

        if ($titular) {
            return response()->json([
            'message' => 'Titular encontrado',
            'titular' => $titular,
        ]);

        }

        return response()->json(['message' => 'Titular no encontrado'], 404);
    }

    public function validarFoto($id, Request $request){

        try{
            $user = auth()->user();
            if($user->rol->nombre == 'admin'){
                $request->validate([
                    'estado_foto' => 'required|in:aprobada,rechazada'
                ]);

                $titular = Titular::findOrFail($id);
                $titular->estado_foto = $request->estado_foto;
                $titular->save();

                return response()->json([
                    'message' => 'Estado de la foto actualizado',
                    'titular' => $titular
                ], 200);
            }
       
        }catch(\Exception $e) {
            return response()->json([
                'error' => 'Ocurrió un error al actualizar el estado de la foto',
                'message' => $e->getMessage()
            ], 500);
        }

    
    
    }

}
