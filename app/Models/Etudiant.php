<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Etudiant extends Model
{
    protected $table      = 'etudiants';
    protected $primaryKey = 'id_etudiant';

    protected $fillable = [
        'nom', 'prenom', 'code_apogee', 'id_filiere', 'user_id',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function filiere()
    {
        return $this->belongsTo(Filiere::class, 'id_filiere', 'id_filiere');
    }

    public function diplome()
    {
        return $this->hasOne(Diplome::class, 'id_etudiant', 'id_etudiant');
    }

    // ✅ زيد هادي باش تخدم whereDoesntHave('diplomes') فـ Controller
    public function diplomes()
    {
        return $this->hasMany(Diplome::class, 'id_etudiant', 'id_etudiant');
    }
}