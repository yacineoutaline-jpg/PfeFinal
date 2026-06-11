<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ], [
            'email.required'    => 'L\'email est obligatoire.',
            'email.email'       => 'L\'email n\'est pas valide.',
            'password.required' => 'Le mot de passe est obligatoire.',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Email ou mot de passe incorrect.'
            ], 401);
        }

        if (!in_array($user->role, ['employe_scolarite', 'administrateur'])) {
            return response()->json([
                'message' => 'Accès non autorisé.'
            ], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'role'  => $user->role,
            'user'  => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
            ]
        ]);
    }

    public function loginEtudiant(Request $request)
    {
        $request->validate([
            'email'       => 'required|email',
            'code_apogee' => 'required|string',
        ], [
            'email.required'       => 'L\'email est obligatoire.',
            'code_apogee.required' => 'Le Code Apogée est obligatoire.',
        ]);

        $user = User::where('email', $request->email)
                    ->where('role', 'etudiant')
                    ->first();

        if (!$user || !Hash::check($request->code_apogee, $user->password)) {
            return response()->json([
                'message' => 'Email ou Code Apogée incorrect.'
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'token'    => $token,
            'role'     => $user->role,
            'user'     => [
                'id'   => $user->id,
                'name' => $user->name,
            ],
            'etudiant' => [
                'id'          => $user->etudiant->id_etudiant,
                'nom'         => $user->etudiant->nom,
                'prenom'      => $user->etudiant->prenom,
                'code_apogee' => $user->etudiant->code_apogee,
                'filiere'     => $user->etudiant->filiere->nom_filiere,
            ]
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'message' => 'Déconnexion réussie.'
        ]);
    }
}