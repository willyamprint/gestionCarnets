<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\User;

class AuthController extends Controller
{
    //
    public function login(Request $request){
        $validator = Validator::make($request->all(),[
            'name'=>'required|string',
            'password'=>'required|string'
        ]);

        if($validator->fails()){
            return response()->json([
                'success'=>false,
                'error'=>$validator->errors()
            ],422);
        }
        
        if(!Auth::attempt($request->all())){
            return response()->json([
                'success'=>false,
                'error'=>'Usuario no autenticado'
            ], 401);
        }

        $user = Auth::user();
        $token =  $user->createToken('apiToken')->plainTextToken;

        return response()->json([
            'success'=>true,
            'token'=>$token,    
            'rol'=>$user->rol
        ]);
    }
    
    public function logout() {

        $user = auth()->user();
        $tokens = $user->tokens;
        foreach ($tokens as $token) {
            $token->revoke();
        }
        return response()->json(['token'=>'NULL']);

    }

    public function registrar(Request $request){
        $validator = Validator::make($request->all(),[
            'name'=>'required|string|max:255',
            // 'email'=>'required|string|unique:users,email',
            'password'=>'required|string',
            "rol_id"=>'required|integer'
        ]);

        if($validator->fails()){
            return response()->json([
                'success'=>false,
                'error'=>$validator->errors()
            ]);
        }

        $user = User::create($request->all());
        $token =  $user->createToken('apiToken')->plainTextToken;

        return response()->json([
            'success'=>true,
            'token'=>$token
        ]);
    }
}
