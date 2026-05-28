<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('company_name')->nullable()->after('name');
            $table->string('phone')->nullable()->after('company_name');
            $table->text('address')->nullable()->after('phone');
            $table->string('website')->nullable()->after('address');
            $table->string('logo_path')->nullable()->after('website');
            $table->string('invoice_prefix')->default('INV')->after('logo_path');
            $table->unsignedInteger('invoice_sequence')->default(0)->after('invoice_prefix');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['company_name', 'phone', 'address', 'website', 'logo_path', 'invoice_prefix', 'invoice_sequence']);
        });
    }
};
