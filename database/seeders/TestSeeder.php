<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use App\Models\Etudiant;
use App\Models\Diplome;
use App\Models\SuiviDiplome;
use App\Models\HistoriqueDiplome;
use App\Models\Filiere;

class TestSeeder extends Seeder
{
    public function run(): void
    {
        $gi = Filiere::where('nom_filiere', 'Génie Informatique')->first();
        $gc = Filiere::where('nom_filiere', 'Génie Civil')->first();
        $gb = Filiere::where('nom_filiere', 'Génie Biologique')->first();

        $etudiants = [
            ['nom' => 'Alami',    'prenom' => 'Youssef',  'code_apogee' => 'APO001', 'id_filiere' => $gi->id_filiere, 'filiere_nom' => $gi->nom_filiere, 'email' => 'youssef@est.ma'],
            ['nom' => 'Benali',   'prenom' => 'Fatima',   'code_apogee' => 'APO002', 'id_filiere' => $gi->id_filiere, 'filiere_nom' => $gi->nom_filiere, 'email' => 'fatima2@est.ma'],
            ['nom' => 'Chraibi',  'prenom' => 'Mohamed',  'code_apogee' => 'APO003', 'id_filiere' => $gi->id_filiere, 'filiere_nom' => $gi->nom_filiere, 'email' => 'mohamed@est.ma'],
            ['nom' => 'Daoudi',   'prenom' => 'Salma',    'code_apogee' => 'APO004', 'id_filiere' => $gc->id_filiere, 'filiere_nom' => $gc->nom_filiere, 'email' => 'salma@est.ma'],
            ['nom' => 'El Fassi', 'prenom' => 'Hamza',    'code_apogee' => 'APO005', 'id_filiere' => $gc->id_filiere, 'filiere_nom' => $gc->nom_filiere, 'email' => 'hamza@est.ma'],
            ['nom' => 'Filali',   'prenom' => 'Zineb',    'code_apogee' => 'APO006', 'id_filiere' => $gb->id_filiere, 'filiere_nom' => $gb->nom_filiere, 'email' => 'zineb@est.ma'],
            ['nom' => 'Gharbi',   'prenom' => 'Omar',     'code_apogee' => 'APO007', 'id_filiere' => $gb->id_filiere, 'filiere_nom' => $gb->nom_filiere, 'email' => 'omar@est.ma'],
            ['nom' => 'Hasbi',    'prenom' => 'Nadia',    'code_apogee' => 'APO008', 'id_filiere' => $gi->id_filiere, 'filiere_nom' => $gi->nom_filiere, 'email' => 'nadia@est.ma'],
            ['nom' => 'Idrissi',  'prenom' => 'Karim',    'code_apogee' => 'APO009', 'id_filiere' => $gi->id_filiere, 'filiere_nom' => $gi->nom_filiere, 'email' => 'karim@est.ma'],
            ['nom' => 'Najili',   'prenom' => 'Nouhaila', 'code_apogee' => 'APO010', 'id_filiere' => $gi->id_filiere, 'filiere_nom' => $gi->nom_filiere, 'email' => 'nouhaila@est.ma'],
        ];

        foreach ($etudiants as $index => $data) {
            DB::transaction(function () use ($data, $index) {

                $user = User::create([
                    'name'     => $data['nom'] . ' ' . $data['prenom'],
                    'email'    => $data['email'],
                    'password' => Hash::make($data['code_apogee']),
                    'role'     => 'etudiant',
                ]);

                $etudiant = Etudiant::create([
                    'nom'         => $data['nom'],
                    'prenom'      => $data['prenom'],
                    'code_apogee' => $data['code_apogee'],
                    'id_filiere'  => $data['id_filiere'],
                    'user_id'     => $user->id,
                ]);

                // ✅ specialite = nom_filiere ديال الطالب
                $diplome = Diplome::create([
                    'nom_diplome' => 'Licence ' . $data['filiere_nom'],
                    'specialite'  => $data['filiere_nom'],
                    'niveau'      => 'Licence',
                    'id_etudiant' => $etudiant->id_etudiant,
                ]);

                if ($index < 4) {
                    SuiviDiplome::create([
                        'etat'          => 'en_cours',
                        'date_creation' => '2026-01-15',
                        'date_prete'    => null,
                        'date_retiree'  => null,
                        'id_diplome'    => $diplome->id_diplome,
                    ]);

                } elseif ($index < 7) {
                    $suivi = SuiviDiplome::create([
                        'etat'          => 'pret',
                        'date_creation' => '2026-01-15',
                        'date_prete'    => '2026-03-01',
                        'date_retiree'  => null,
                        'id_diplome'    => $diplome->id_diplome,
                    ]);

                    HistoriqueDiplome::create([
                        'mention'      => 'Bien',
                        'date_retiree' => null,
                        'id_diplome'   => $diplome->id_diplome,
                        'id_suivi'     => $suivi->id_suivi,
                    ]);

                } else {
                    $suivi = SuiviDiplome::create([
                        'etat'          => 'retire',
                        'date_creation' => '2026-01-15',
                        'date_prete'    => '2026-03-01',
                        'date_retiree'  => '2026-04-01',
                        'id_diplome'    => $diplome->id_diplome,
                    ]);

                    HistoriqueDiplome::create([
                        'mention'      => 'Très Bien',
                        'date_retiree' => '2026-04-01',
                        'id_diplome'   => $diplome->id_diplome,
                        'id_suivi'     => $suivi->id_suivi,
                    ]);
                }
            });
        }
    }
}