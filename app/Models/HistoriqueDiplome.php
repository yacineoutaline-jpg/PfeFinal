<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HistoriqueDiplome extends Model
{
    protected $table      = 'historique_diplome';
    protected $primaryKey = 'id_historique';

    protected $fillable = [
        'mention', 'date_retiree', 'id_diplome', 'id_suivi',
    ];

    public function diplome()
    {
        return $this->belongsTo(Diplome::class, 'id_diplome', 'id_diplome');
    }

    public function suivi()
    {
        return $this->belongsTo(SuiviDiplome::class, 'id_suivi', 'id_suivi');
    }
}