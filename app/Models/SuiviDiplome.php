<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SuiviDiplome extends Model
{
    protected $table      = 'suivi_diplome';
    protected $primaryKey = 'id_suivi';

    protected $fillable = [
        'etat', 'date_creation', 'date_prete',
        'date_retiree', 'id_diplome',
        // ❌ id_historique محذوف
    ];

    public function diplome()
    {
        return $this->belongsTo(Diplome::class, 'id_diplome', 'id_diplome');
    }

    public function historique()
    {
        return $this->hasOne(HistoriqueDiplome::class, 'id_suivi', 'id_suivi');
    }
}