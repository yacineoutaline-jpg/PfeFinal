<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        $users = User::whereIn('role', ['employe_scolarite', 'administrateur'])->get();
        return response()->json($users);
    }

    public function show($id)
    {
        $user = User::whereIn('role', ['employe_scolarite', 'administrateur'])
                    ->findOrFail($id);
        return response()->json($user);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'     => 'required|string|max:100',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|min:6',
            'role'     => 'required|in:employe_scolarite,administrateur',
        ], [
            'name.required'     => 'Le nom est obligatoire.',
            'email.required'    => 'L\'email est obligatoire.',
            'email.unique'      => 'Cet email existe déjà.',
            'password.required' => 'Le mot de passe est obligatoire.',
            'password.min'      => 'Le mot de passe doit contenir au moins 6 caractères.',
            'role.required'     => 'Le rôle est obligatoire.',
            'role.in'           => 'Le rôle doit être employe_scolarite ou administrateur.',
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => $request->role,
        ]);

        return response()->json([
            'message' => 'Compte ajouté avec succès.',
            'user'    => $user
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $user = User::whereIn('role', ['employe_scolarite', 'administrateur'])
                    ->findOrFail($id);

        $request->validate([
            'name'  => 'required|string|max:100',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'role'  => 'required|in:employe_scolarite,administrateur',
        ], [
            'name.required'  => 'Le nom est obligatoire.',
            'email.required' => 'L\'email est obligatoire.',
            'email.unique'   => 'Cet email existe déjà.',
            'role.required'  => 'Le rôle est obligatoire.',
        ]);

        $user->update([
            'name'  => $request->name,
            'email' => $request->email,
            'role'  => $request->role,
        ]);

        return response()->json([
            'message' => 'Compte modifié avec succès.',
            'user'    => $user
        ]);
    }

    public function destroy($id)
    {
        $user = User::whereIn('role', ['employe_scolarite', 'administrateur'])
                    ->findOrFail($id);

        if ($user->id === auth()->id()) {
            return response()->json([
                'message' => 'Vous ne pouvez pas supprimer votre propre compte.'
            ], 422);
        }

        $user->delete();

        return response()->json([
            'message' => 'Compte supprimé avec succès.'
        ]);
    }
}