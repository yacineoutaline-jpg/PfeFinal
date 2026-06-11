<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('suivi_diplome', function (Blueprint $table) {
            $table->id('id_suivi');
            $table->enum('etat', ['en_cours', 'pret', 'retire'])
                  ->default('en_cours');
            $table->date('date_creation')->nullable();
            $table->date('date_prete')->nullable();
            $table->date('date_retiree')->nullable();
            $table->foreignId('id_diplome')
                  ->constrained('diplomes', 'id_diplome')
                  ->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('suivi_diplome');
    }
};