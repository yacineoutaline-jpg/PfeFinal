<?php
namespace App\Http\Controllers;

use App\Models\Filiere;
use Illuminate\Http\Request;

class FiliereController extends Controller
{
    // GET /api/employe/filieres
    public function index()
    {
        return response()->json(Filiere::all());
    }
}