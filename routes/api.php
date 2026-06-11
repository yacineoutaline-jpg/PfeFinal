<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\FiliereController;
use App\Http\Controllers\EtudiantController;
use App\Http\Controllers\DiplomeController;
use App\Http\Controllers\SuiviDiplomeController;
use App\Http\Controllers\HistoriqueController;
use App\Http\Controllers\UserController;

// ── Auth ──────────────────────────────────────
Route::post('/login',          [AuthController::class, 'login']);
Route::post('/login-etudiant', [AuthController::class, 'loginEtudiant']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    // ── Étudiant ──────────────────────────────
    Route::middleware('role:etudiant')
         ->prefix('etudiant')
         ->group(function () {
        Route::get('/suivi',      [SuiviDiplomeController::class, 'consulter']);
        Route::get('/historique', [HistoriqueController::class,   'consulter']);
    });

    // ── Employé Scolarité ─────────────────────
    Route::middleware('role:employe_scolarite')
         ->prefix('employe')
         ->group(function () {

        // Filieres (read only)
        Route::get('/filieres',           [FiliereController::class,      'index']);

        // Etudiants (sans DELETE selon le prompt)
        Route::get('/etudiants',          [EtudiantController::class,     'index']);
        Route::get('/etudiants-sans-diplome', [EtudiantController::class, 'sansDiplome']);
        Route::post('/etudiants',         [EtudiantController::class,     'store']);
        Route::get('/etudiants/{id}',     [EtudiantController::class,     'show']);
        Route::put('/etudiants/{id}',     [EtudiantController::class,     'update']);

        // Diplomes (sans DELETE selon le prompt)
        Route::get('/diplomes',           [DiplomeController::class,      'index']);
        Route::post('/diplomes',          [DiplomeController::class,      'store']);
        Route::get('/diplomes/{id}',      [DiplomeController::class,      'show']);
        Route::put('/diplomes/{id}',      [DiplomeController::class,      'update']);

        // Suivi
        Route::get('/suivi',              [SuiviDiplomeController::class, 'index']);
        Route::patch('/suivi/{id}/pret',  [SuiviDiplomeController::class, 'marquerPret']);
        Route::patch('/suivi/{id}/retire',[SuiviDiplomeController::class, 'marquerRetire']);

        // Historique (read only)
        Route::get('/historique',         [HistoriqueController::class,   'index']);
    });

    // ── Administrateur ────────────────────────
    Route::middleware('role:administrateur')
         ->prefix('administrateur')
         ->group(function () {
        Route::get('/users',              [UserController::class,         'index']);
        Route::post('/users',             [UserController::class,         'store']);
        Route::get('/users/{id}',         [UserController::class,         'show']);
        Route::put('/users/{id}',         [UserController::class,         'update']);
        Route::delete('/users/{id}',      [UserController::class,         'destroy']);
    });
});