<?php
namespace App\Http\Controllers;

use App\Models\Etudiant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class EtudiantController extends Controller
{
    // GET /api/employe/etudiants
    public function index(Request $request)
    {
        $query = Etudiant::with('user', 'filiere');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nom', 'LIKE', "%{$search}%")
                  ->orWhere('prenom', 'LIKE', "%{$search}%")
                  ->orWhere('code_apogee', 'LIKE', "%{$search}%");
            });
        }

        if ($request->filled('id_filiere')) {
            $query->where('id_filiere', $request->id_filiere);
        }

        $etudiants = $query->orderBy('id_filiere')->get();

        $grouped = $etudiants->groupBy(function ($etudiant) {
            return $etudiant->filiere->nom_filiere;
        });

        return response()->json($grouped);
    }

    // GET /api/employe/etudiants/{id}
    public function show($id)
    {
        $etudiant = Etudiant::with('user', 'filiere', 'diplomes')->findOrFail($id);
        return response()->json($etudiant);
    }

    // POST /api/employe/etudiants
    public function store(Request $request)
    {
        $request->validate([
            'nom'         => 'required|string|max:100',
            'prenom'      => 'required|string|max:100',
            'code_apogee' => 'required|string|unique:etudiants,code_apogee',
            'id_filiere'  => 'required|exists:filieres,id_filiere',
            'email'       => 'required|email|unique:users,email',
        ], [
            'nom.required'         => 'Le nom est obligatoire.',
            'prenom.required'      => 'Le prénom est obligatoire.',
            'code_apogee.required' => 'Le Code Apogée est obligatoire.',
            'code_apogee.unique'   => 'Ce Code Apogée existe déjà.',
            'id_filiere.required'  => 'La filière est obligatoire.',
            'id_filiere.exists'    => 'La filière n\'existe pas.',
            'email.required'       => 'L\'email est obligatoire.',
            'email.unique'         => 'Cet email existe déjà.',
        ]);

        $result = DB::transaction(function () use ($request) {
            $user = User::create([
                'name'     => $request->nom . ' ' . $request->prenom,
                'email'    => $request->email,
                'password' => Hash::make($request->code_apogee),
                'role'     => 'etudiant',
            ]);

            $etudiant = Etudiant::create([
                'nom'         => $request->nom,
                'prenom'      => $request->prenom,
                'code_apogee' => $request->code_apogee,
                'id_filiere'  => $request->id_filiere,
                'user_id'     => $user->id,
            ]);

            return $etudiant;
        });

        return response()->json([
            'message'  => 'Étudiant ajouté avec succès.',
            'etudiant' => $result->load('filiere', 'user')
        ], 201);
    }

    // PUT /api/employe/etudiants/{id}
    public function update(Request $request, $id)
    {
        $etudiant = Etudiant::with('user')->findOrFail($id);

        $request->validate([
            'nom'        => 'required|string|max:100',
            'prenom'     => 'required|string|max:100',
            'id_filiere' => 'required|exists:filieres,id_filiere',
            'email'      => 'required|email|unique:users,email,' . $etudiant->user->id,
        ], [
            'nom.required'        => 'Le nom est obligatoire.',
            'prenom.required'     => 'Le prénom est obligatoire.',
            'id_filiere.required' => 'La filière est obligatoire.',
            'id_filiere.exists'   => 'La filière n\'existe pas.',
            'email.required'      => 'L\'email est obligatoire.',
            'email.unique'        => 'Cet email existe déjà.',
        ]);

        DB::transaction(function () use ($request, $etudiant) {
            $etudiant->update([
                'nom'        => $request->nom,
                'prenom'     => $request->prenom,
                'id_filiere' => $request->id_filiere,
            ]);

            $etudiant->user->update([
                'name'  => $request->nom . ' ' . $request->prenom,
                'email' => $request->email,
            ]);
        });

        return response()->json([
            'message'  => 'Étudiant modifié avec succès.',
            'etudiant' => $etudiant->load('filiere', 'user')
        ]);
    }

    // DELETE /api/employe/etudiants/{id}
    public function destroy($id)
    {
        $etudiant = Etudiant::with('user')->findOrFail($id);

        DB::transaction(function () use ($etudiant) {
            $etudiant->user->delete();
            $etudiant->delete();
        });

        return response()->json([
            'message' => 'Étudiant supprimé avec succès.'
        ]);
    }

    // GET /api/employe/etudiants-sans-diplome?id_filiere=1
    public function sansDiplome(Request $request)
    {
        $request->validate([
            'id_filiere' => 'nullable|exists:filieres,id_filiere',
        ], [
            'id_filiere.exists' => 'La filière n\'existe pas.',
        ]);

        $query = Etudiant::with('filiere')->whereDoesntHave('diplomes');

        if ($request->filled('id_filiere')) {
            $query->where('id_filiere', $request->id_filiere);
        }

        return response()->json($query->orderBy('nom')->orderBy('prenom')->get());
    }
}