<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Filiere;

class FiliereSeeder extends Seeder
{
    public function run(): void
    {
        $filieres = [
            'Génie Informatique',
            'Génie Civil',
            'Génie Biologique',
            'Génie Minier',
            'Informatique Décisionnelle et Statistiques',
            'Infrastructures, Traitement et Analyse de Données Massives',
            'Licence Professionnelle Génie Civil',
        ];

        foreach ($filieres as $nom) {
            Filiere::create(['nom_filiere' => $nom]);
        }
    }
}