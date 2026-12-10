<?php

use App\Http\Controllers\Api\JedController;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:120,1')
    ->prefix('jed')
    ->name('jed.')
    ->group(function () {
        Route::get('/', [JedController::class, 'index'])->name('index');
        Route::get('/site', [JedController::class, 'site'])->name('site');
        Route::get('/menu', [JedController::class, 'menu'])->name('menu');
        Route::get('/sections', [JedController::class, 'sections'])->name('sections');
        Route::get('/highlights', [JedController::class, 'highlights'])->name('highlights');
        Route::get('/features', [JedController::class, 'features'])->name('features');
        Route::get('/projects', [JedController::class, 'projects'])->name('projects');
        Route::get('/services', [JedController::class, 'services'])->name('services');
        Route::get('/contact-links', [JedController::class, 'contactLinks'])->name('contact-links');

        // Proxy the WordPress REST API so jed.expert blog can fetch through the CDN.
        Route::get('/wp/{path}', [JedController::class, 'wordpressProxy'])
            ->name('wordpress')
            ->where('path', '.*');
    });
