<?php
namespace App\Http\Controllers;

use App\Models\HistoriqueDiplome;
use App\Models\SuiviDiplome;
use Illuminate\Http\Request;

class HistoriqueController extends Controller
{
    // GET /api/employe/historique?specialite=...
    public function index(Request $request)
    {
        $query = HistoriqueDiplome::with('diplome.etudiant.filiere');

        // ✅ فلتر بـ specialite حسب السيناريو
        if ($request->filled('specialite')) {
            $query->whereHas('diplome', function ($q) use ($request) {
                $q->where('specialite', 'LIKE', "%{$request->specialite}%");
            });
        }

        if ($request->filled('id_filiere')) {
            $query->whereHas('diplome.etudiant', function ($q) use ($request) {
                $q->where('id_filiere', $request->id_filiere);
            });
        }

        return response()->json($query->get());
    }

    // GET /api/employe/historique/{id}
    public function show($id)
    {
        $historique = HistoriqueDiplome::with('diplome.etudiant.filiere')->findOrFail($id);
        return response()->json($historique);
    }

    // GET /api/etudiant/historique
    public function consulter()
    {
        $etudiant = auth()->user()->etudiant;

        $historique = HistoriqueDiplome::with('diplome')
            ->whereHas('diplome', function ($q) use ($etudiant) {
                $q->where('id_etudiant', $etudiant->id_etudiant);
            })->first();

        if (!$historique) {
            return response()->json(['message' => 'Aucun historique disponible.'], 404);
        }

        return response()->json([
            'diplome'      => $historique->diplome->nom_diplome,
            'niveau'       => $historique->diplome->niveau,
            'specialite'   => $historique->diplome->specialite,
            'mention'      => $historique->mention,
            'date_retiree' => $historique->date_retiree,
        ]);
    }
}