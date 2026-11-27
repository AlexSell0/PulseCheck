<?php

use Illuminate\Support\Facades\Route;

Route::get('/{page}', [App\Http\Controllers\HomeController::class, 'index'])->where('page', '^(?!storage|files).*');
