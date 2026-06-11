<?php
namespace App\Http\Controllers;

use App\Models\Diplome;
use App\Models\SuiviDiplome;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DiplomeController extends Controller
{
    // GET /api/employe/diplomes?specialite=Génie Logiciel
    public function index(Request $request)
    {
        $query = Diplome::with('etudiant.filiere', 'suivi');

        // ✅ فلتر بـ specialite حسب السيناريو (مو id_filiere)
        if ($request->filled('specialite')) {
            $query->where('specialite', 'LIKE', "%{$request->specialite}%");
        }

        if ($request->filled('id_filiere')) {
            $query->whereHas('etudiant', function ($q) use ($request) {
                $q->where('id_filiere', $request->id_filiere);
            });
        }

        $diplomes = $query->get();

        $grouped = $diplomes->groupBy(function ($diplome) {
            return $diplome->etudiant->filiere->nom_filiere;
        });

        return response()->json($grouped);
    }

    // GET /api/employe/diplomes/{id}
    public function show($id)
    {
        $diplome = Diplome::with('etudiant.filiere', 'suivi', 'historique')->findOrFail($id);
        return response()->json($diplome);
    }

    // POST /api/employe/diplomes
    public function store(Request $request)
    {
        $request->validate([
            'nom_diplome' => 'required|string|max:150',
            'specialite'  => 'required|string|max:150',
            'niveau'      => 'required|in:DUT,Bachelor',
            'id_etudiant' => 'required|exists:etudiants,id_etudiant',
        ], [
            'nom_diplome.required' => 'Le nom du diplôme est obligatoire.',
            'specialite.required'  => 'La spécialité est obligatoire.',
            'niveau.required'      => 'Le niveau est obligatoire.',
            'niveau.in'            => 'Le niveau doit être DUT ou Licence.',
            'id_etudiant.required' => 'L\'étudiant est obligatoire.',
            'id_etudiant.exists'   => 'L\'étudiant n\'existe pas.',
        ]);

        $result = DB::transaction(function () use ($request) {
            // ✅ only() بدل all() باش ما يدخلش fields غير مرغوب فيها
            $diplome = Diplome::create($request->only([
                'nom_diplome', 'specialite', 'niveau', 'id_etudiant'
            ]));

            SuiviDiplome::create([
                'etat'          => 'en_cours',
                'date_creation' => now()->toDateString(),
                'date_prete'    => null,
                'date_retiree'  => null,
                'id_diplome'    => $diplome->id_diplome,
            ]);

            return $diplome;
        });

        return response()->json([
            'message' => 'Diplôme ajouté. Suivi créé automatiquement. État: en_cours.',
            'diplome' => $result->load('etudiant.filiere', 'suivi')
        ], 201);
    }

    // PUT /api/employe/diplomes/{id}
    public function update(Request $request, $id)
    {
        $diplome = Diplome::findOrFail($id);

        $request->validate([
            'nom_diplome' => 'required|string|max:150',
            'specialite'  => 'required|string|max:150',
            'niveau'      => 'required|in:DUT,Bachelor',
        ], [
            'nom_diplome.required' => 'Le nom du diplôme est obligatoire.',
            'specialite.required'  => 'La spécialité est obligatoire.',
            'niveau.required'      => 'Le niveau est obligatoire.',
            'niveau.in'            => 'Le niveau doit être DUT ou Bachelor.',
        ]);

        $diplome->update([
            'nom_diplome' => $request->nom_diplome,
            'specialite'  => $request->specialite,
            'niveau'      => $request->niveau,
        ]);

        return response()->json([
            'message' => 'Diplôme modifié avec succès.',
            'diplome' => $diplome->load('etudiant.filiere')
        ]);
    }
}