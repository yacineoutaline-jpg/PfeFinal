<?php
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'Bienvenue — Système de Suivi des Diplômes EST',
        'login'   => [
            'employe_administrateur' => '/api/login',
            'etudiant'               => '/api/login-etudiant',
        ]
    ]);
});