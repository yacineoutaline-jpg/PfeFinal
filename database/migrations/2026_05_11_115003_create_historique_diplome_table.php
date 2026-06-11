<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('historique_diplome', function (Blueprint $table) {
            $table->id('id_historique');
            $table->enum('mention', [
                'Passable',
                'Assez Bien',
                'Bien',
                'Très Bien'
            ])->nullable();
            $table->date('date_retiree')->nullable();
            $table->foreignId('id_diplome')
                  ->constrained('diplomes', 'id_diplome')
                  ->onDelete('cascade');
            $table->foreignId('id_suivi')
                  ->constrained('suivi_diplome', 'id_suivi')
                  ->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('historique_diplome');
    }
};