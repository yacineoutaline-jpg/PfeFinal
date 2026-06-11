<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UtilisateurSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name'     => 'Administrateur',
            'email'    => 'admin@estfbs.ma',
            'password' => Hash::make('Admin@2026@'),
            'role'     => 'administrateur',
        ]);

        User::create([
            'name'     => 'Employé de Scolarité',
            'email'    => 'employe@estfbs.ma',
            'password' => Hash::make('employe@2026'),
            'role'     => 'employe_scolarite',
        ]);
    }
}