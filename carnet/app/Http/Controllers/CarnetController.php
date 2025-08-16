<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Titular;
use App\Models\Carnet;
use App\Models\User;
use App\Models\Programa;
use App\Models\Campus;
use App\Models\CampusPrograma;

use Illuminate\Support\Facades\Validator;


class CarnetController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {   
        try{
            $user = auth()->user();
            if($user->rol->nombre == 'admin'|| auth()->user()->rol->nombre == 'soporte'){
                $carnets = Carnet::with("titular.campus","titular.campusPrograma.campus", "titular.campusPrograma.programa")->get();
                
                foreach ($carnets as $carnet) {
                    if ($carnet->titular && $carnet->titular->foto) {
                        $carnet->titular->foto = asset('storage/' . $carnet->titular->foto);
                    } else {
                        $carnet->titular->foto = null;
                    }
                }
                
                return response()->json(["carnets" =>$carnets], 200);
            }

            if ($user->rol->nombre == 'admin' || $user->rol->nombre == 'soporte') {
            if ($request->filled('campus_id')) {
                $query->whereHas('titular.campusPrograma.campus', function ($q) use ($request) {
                    $q->where('id', $request->campus_id);
                });
            }

            if ($request->filled('programa_id')) {
                $query->whereHas('titular.campusPrograma.programa', function ($q) use ($request) {
                    $q->where('id', $request->programa_id);
                });
            }

            if ($request->filled('cargo')) {
                $query->whereHas('titular', function ($q) use ($request) {
                    $q->where('cargo', $request->cargo);
                });
            }

            $carnets = $query->get();
            return response()->json(["carnets" => $carnets], 200);
        }
        
        }catch(\Exception $e){
            return response()->json([
                "error" => "se produjo un error en la consulta de los carnets",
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
            $admin = auth()->user();
            $validator = Validator::make($request->all(), [
        
            //para titular//
            'nombre' => 'required|string',
            'apellido' => 'required|string',
            'documento' => 'required|numeric',
            'cargo' => 'required|in:estudiante,docente,administrativo',
            'foto' => 'nullable|string',
            'celular' => 'required|numeric',
            'campus_id' => 'required_if:cargo,docente,administrativo|exists:campuses,id',
            'campus_programa_id' => 'required_if:cargo,estudiante|exists:campus_programa,id',


            //carnet//
            'semestre' => 'required_if:cargo,estudiante|numeric|min:1',
            'nImpreso' => 'nullable|numeric',
            'razon' => 'required|in:nuevo,duplicado,defectuoso',
            'ultimaFechaEntrega' => 'required|date'
        ]);

        if ($validator->fails()) {
            return response()->json([
                "error" => "Validación fallida",
                "detalles" => $validator->errors()
            ], 422);
        }   


        $admin = auth()->user(); 
        if($admin->rol->nombre == 'admin'){
            $titular = Titular::create([
                "nombre" => $request->nombre,
                "apellido" => $request->apellido, 
                "documento" => $request->documento,
                "cargo" => $request->cargo,
                "foto" => $request->foto, 
                "celular" => $request->celular,
                "campus_id" => $request->cargo !== 'estudiante' ? $request->campus_id : null,
                "campus_programa_id" => $request->cargo === 'estudiante' ? $request->campus_programa_id : null
            ]);

            $titular = Titular::where('documento', $request->documento)->first();

            if (!$titular) {
                $titular = Titular::create([
                    "nombre" => $request->nombre,
                    "apellido" => $request->apellido,
                    "documento" => $request->documento,
                    "cargo" => $request->cargo,
                    "foto" => $request->foto,
                    "celular" => $request->celular,
                    "campus_id" => $request->cargo !== 'estudiante' ? $request->campus_id : null,
                    "campus_programa_id" => $request->cargo === 'estudiante' ? $request->campus_programa_id : null
                ]);
            }

            $ultimoNImpreso = Carnet::where('titular_id', $titular->id)->max('nImpreso') ?? 0;

            if ($request->razon === 'nuevo') {
                $nImpreso = 1;
            } else {
                $nImpreso = $ultimoNImpreso + 1;
            }

            $carnet = Carnet::create([
                "titular_id" => $titular->id,
                "semestre" => $request->cargo === 'estudiante'? $request->semestre: null, 
                "nImpreso" => $nImpreso, 
                "razon" => $request->razon, 
                "ultimaFechaEntrega" => $request->ultimaFechaEntrega
            ]);

            
            return response()->json([
            "message" => "Carnet creado correctamente",
            "carnet" => $carnet,
            "titular" => $titular

        ], 200);
    }
    
            
        if($user->rol->nombre != 'admin'){
            return response()->json([
                "error"=> "rol no autorizado"
            ], 401);
        }


        if ($request->cargo === 'estudiante') {
            $request->validate([
            'campus_programa_id' => 'required|exists:campus_programa,id',
        ]);
            $titular->campus_programa_id = $request->campus_programa_id;
            $titular->campus_id = null;
        } else {
            $request->validate([
            'campus_id' => 'required|exists:campus,id',
        ]);
            $titular->campus_id = $request->campus_id;
            $titular->campus_programa_id = null;
        }

        }catch(\Exception $e){
            return response()->json([
            "error" => "error al intentar crear el carnet",
            "message" => $e->getMessage()
        ], 500);
}
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {   try{

            $user = auth()->user();
    
            $carnet = Carnet::with('titular.campusPrograma.campus',
                'titular.campusPrograma.programa', 'titular.campus')->get()->find($id);
            if(!$carnet){
                return response()->json([
                "error" => "no se encontro el id del carnet"], 404);
            }
            return response()->json(["carnet" => $carnet], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "no se encontro el carnet",
                "message" => $e->getMessage()
            ], 500);
        }
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id){
    try {
        $user = auth()->user();

        $validator = Validator::make($request->all(), [
            'titular.nombre' => 'required|string',
            'titular.apellido' => 'required|string',
            'titular.documento' => 'required|numeric',
            'titular.cargo' => 'required|in:estudiante,docente,administrativo',
            'titular.foto' => 'nullable|string',
            'titular.celular' => 'required|numeric',
            'titular.campus_id' => 'required_if:titular.cargo,administrativo,docente,estudiante|exists:campuses,id',
            'titular.programa_id' => 'required_if:titular.cargo,estudiante|exists:programas,id',

            'semestre' => 'required_if:titular.cargo,estudiante|numeric|min:1',
            'nImpreso' => 'nullable|numeric',
            'razon' => 'nullable|string',
            'ultimaFechaEntrega' => 'required|date'
        ]);

        if ($validator->fails()) {
            return response()->json([
                "error" => "Validación fallida",
                "detalles" => $validator->errors()
            ], 422);
        }

        $validated = $validator->validated();

        if ($user->rol->nombre == 'admin') {
            $carnet = Carnet::with("titular")->find($id);

            if (!$carnet) {
                return response()->json([
                    "error" => "No se encontró el ID del carnet"
                ], 404);
            }
                if (isset($validated['titular']['campus_id']) && isset($validated['titular']['programa_id'])) {
                    $campusPrograma = CampusPrograma::where('campus_id', $validated['titular']['campus_id'])
                        ->where('programa_id', $validated['titular']['programa_id'])
                        ->first();

                if (!$campusPrograma) {
                    $campusPrograma = CampusPrograma::create([
                        'campus_id' => $validated['titular']['campus_id'],
                        'programa_id' => $validated['titular']['programa_id']
                    ]);
                }

                $validated['titular']['campus_programa_id'] = $campusPrograma->id;
            }

            if ($carnet->titular) {
                $carnet->titular->update([
                    'nombre' => $validated['titular']['nombre'],
                    'apellido' => $validated['titular']['apellido'],
                    'documento' => $validated['titular']['documento'],
                    'cargo' => $validated['titular']['cargo'],
                    // 'foto' => $validated['titular']['foto'] ?? null,
                    'celular' => $validated['titular']['celular'],
                    'campus_id' => $validated['titular']['campus_id'] ?? null,
                    'campus_programa_id' => $validated['titular']['campus_programa_id'] ?? null,
                ]);
            }

            // $carnet->semestre = $validated['semestre'];
            if (array_key_exists('semestre', $validated)) {
                $carnet->semestre = $validated['semestre'];
            } 

            $carnet->razon = $validated['razon'];
            $carnet->ultimaFechaEntrega = $validated['ultimaFechaEntrega'];

            if (in_array($validated['razon'], ['duplicado'])) {
                $carnet->nImpreso = ($carnet->nImpreso ?? 0) + 1;
            }

            $carnet->save();
            $carnet->refresh();

            return response()->json([
                "carnet" => $carnet,
                "message" => "Carnet actualizado"
            ], 200);
        }

        return response()->json([
            "message" => "Rol no autorizado"
        ], 401);

    } catch (\Exception $e) {
        return response()->json([
            "error" => "No se pudo actualizar el carnet, revise los datos",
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
                    "message" => "rol no autorizado"
                ], 401);
            }
            $carnet = Carnet::find($id);
            if(!$carnet){
                return response()->json([
                    "error" => "No se encontro el id del carnet que se quiere eliminar"
                ], 404);
            }
            $carnet->delete();
            return response()->json(["carnet" => $carnet, 
            "message" => "se elimino correctamente el carnet"], 200);
        }catch(\Exception $e) {
            return response()->json([
                "error" => "No se pudo eliminar el carnet",
                "message" => $e->getMessage()
            ], 500);
        }
    }

    public function getCarnetTitular(string $id, Request $request){
        try{
            $nombre = $request->input('nombre');
            $documento = $request->input('documento'); 

            $carnet = Carnet::where('titular_id', $id)->with('titular.campusPrograma.programa')->first();
            if (!$carnet) {
                return response()->json(['message' => 'No se encontró carnet para ese titular'], 404);
            }

            $titular = $carnet->titular;
            if ((string) $titular->documento !== (string) $documento) {
                return response()->json([
                    "error" => "Las credenciales no coinciden"
                ], 401);
            }

            return response()->json(['carnet' => $carnet, 'foto_url' => asset('storage/' . $titular->foto)], 200);
        }catch(\Exception $e){
            return response()->json([
                "error" => "Error al obtener el carnet del titular",
                "message" => $e->getMessage()
            ], 500);
        }   
    }


    public function getCarnetDuplicado(string $id, Request $request) {
        try {
            $nombre = $request->input('nombre');
            $documento = $request->input('documento');
            $carnet = Carnet::where('titular_id', $id)
                ->with('titular.campusPrograma.programa')
                ->orderBy('created_at', 'desc') 
                ->first();
            if (!$carnet) {
                return response()->json(['message' => 'No se encontró duplicado'], 404);
            }
            $titular = $carnet->titular;
            if ((string) $titular->documento !== (string) $documento) {
                return response()->json(["error" => "Las credenciales no coinciden"], 401);
            }
            return response()->json(['carnet' => $carnet, 'foto_url' => asset('storage/' . $titular->foto)], 200);
        } catch (\Exception $e) {
            return response()->json(["error" => "Error al obtener duplicado", "message" => $e->getMessage()], 500);
        }
    }

    public function marcarImpreso($documento)
{
    $titular = \App\Models\Titular::where('documento', $documento)->first();

    if (!$titular) {
        return response()->json([
            'success' => false,
            'message' => 'Titular no encontrado'
        ], 404);
    }

    $carnets = \App\Models\Carnet::where('titular_id', $titular->id)->get();

    if ($carnets->isEmpty()) {
        return response()->json([
            'success' => false,
            'message' => 'No se encontraron carnets para este titular'
        ], 404);
    }

    foreach ($carnets as $carnet) {
        $carnet->estado = 'Impreso';
        $carnet->save();
    }

    return response()->json([
        'success' => true,
        'message' => 'Registro exitoso',
        'carnets' => $carnets
    ]);
}

    public function buscarPorDocumento($documento){
        $titular = \App\Models\Titular::where('documento', $documento)
            ->with('carnet')
            ->first();

        if (!$titular) {
            return response()->json([
                'success' => false,
                'message' => 'Titular no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'titular' => [
                'documento' => $titular->documento,
                'nombre' => $titular->nombre,
                'apellido' => $titular->apellido,
                'estado_carnet' => $titular->carnet->estado ?? 'Sin carnet'
            ]
        ]);
    }

}