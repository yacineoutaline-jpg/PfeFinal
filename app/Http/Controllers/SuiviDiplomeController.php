<?php
namespace App\Http\Controllers;

use App\Models\SuiviDiplome;
use App\Models\HistoriqueDiplome;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SuiviDiplomeController extends Controller
{
    // GET /api/employe/suivi?specialite=...&etat=...
    public function index(Request $request)
    {
        $query = SuiviDiplome::with('diplome.etudiant.filiere', 'historique');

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

        if ($request->filled('etat')) {
            $query->where('etat', $request->etat);
        }

        return response()->json($query->get());
    }

    // GET /api/employe/suivi/{id}
    public function show($id)
    {
        $suivi = SuiviDiplome::with('diplome.etudiant.filiere', 'historique')->findOrFail($id);
        return response()->json($suivi);
    }

    // PATCH /api/employe/suivi/{id}/pret
    public function marquerPret(Request $request, $id)
    {
        $request->validate([
            'mention' => 'required|in:Passable,Assez Bien,Bien,Très Bien',
        ], [
            'mention.required' => 'La mention est obligatoire.',
            'mention.in'       => 'Mention invalide.',
        ]);

        $suivi = SuiviDiplome::findOrFail($id);

        if ($suivi->etat !== 'en_cours') {
            return response()->json(['message' => 'Suivi déjà mis à jour.'], 422);
        }

        DB::transaction(function () use ($suivi, $request) {
            $suivi->update([
                'etat'       => 'pret',
                'date_prete' => now()->toDateString(),
            ]);

            HistoriqueDiplome::create([
                'mention'      => $request->mention,
                'date_retiree' => null,
                'id_diplome'   => $suivi->id_diplome,
                'id_suivi'     => $suivi->id_suivi,
            ]);
        });

        return response()->json([
            'message' => 'Diplôme marqué prêt. Historique créé automatiquement.',
            'suivi'   => $suivi->load('historique')
        ]);
    }

    // PATCH /api/employe/suivi/{id}/retire
    public function marquerRetire($id)
    {
        $suivi = SuiviDiplome::with('historique')->findOrFail($id);

        if ($suivi->etat !== 'pret') {
            return response()->json(['message' => 'Le diplôme n\'est pas encore prêt.'], 422);
        }

        DB::transaction(function () use ($suivi) {
            $suivi->update([
                'etat'         => 'retire',
                'date_retiree' => now()->toDateString(),
            ]);

            if ($suivi->historique) {
                $suivi->historique->update([
                    'date_retiree' => now()->toDateString(),
                ]);
            }
        });

        return response()->json([
            'message' => 'Diplôme marqué retiré. Historique mis à jour.',
            'suivi'   => $suivi->load('historique')
        ]);
    }

    // GET /api/etudiant/suivi
    public function consulter()
    {
        $etudiant = auth()->user()->etudiant;

        $suivi = SuiviDiplome::with('diplome')
            ->whereHas('diplome', function ($q) use ($etudiant) {
                $q->where('id_etudiant', $etudiant->id_etudiant);
            })->first();

        if (!$suivi) {
            return response()->json(['message' => 'Aucun suivi disponible.'], 404);
        }

        return response()->json([
            'diplome'       => $suivi->diplome->nom_diplome,
            'niveau'        => $suivi->diplome->niveau,
            'specialite'    => $suivi->diplome->specialite,
            'etat'          => $suivi->etat,
            'date_creation' => $suivi->date_creation,
            'date_prete'    => $suivi->date_prete,
            'date_retiree'  => $suivi->date_retiree,
        ]);
    }
}