<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Filiere extends Model
{
    protected $table      = 'filieres';
    protected $primaryKey = 'id_filiere';

    protected $fillable = ['nom_filiere'];

    public function etudiants()
    {
        return $this->hasMany(Etudiant::class, 'id_filiere', 'id_filiere');
    }
}