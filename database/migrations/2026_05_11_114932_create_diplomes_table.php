<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('diplomes', function (Blueprint $table) {
            $table->id('id_diplome');
            $table->string('nom_diplome');
            $table->string('specialite');
            $table->enum('niveau', ['DUT', 'Licence']);
            $table->foreignId('id_etudiant')
                  ->constrained('etudiants', 'id_etudiant')
                  ->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('diplomes');
    }
};