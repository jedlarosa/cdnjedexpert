<?php

use App\Http\Controllers\Auth\Login;
use App\Http\Controllers\CRUD;
use App\Http\Controllers\Dashboard;
use App\Http\Controllers\Jed\ContactLinkController;
use App\Http\Controllers\Jed\FeatureController;
use App\Http\Controllers\Jed\HighlightController;
use App\Http\Controllers\Jed\MenuItemController;
use App\Http\Controllers\Jed\Overview;
use App\Http\Controllers\Jed\ProjectController;
use App\Http\Controllers\Jed\SectionController;
use App\Http\Controllers\Jed\ServiceController;
use App\Http\Controllers\Jed\SiteSettingController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Guest routes.
Route::middleware('guest')->group(function () {
    Route::get('/', [Login::class, 'showLoginForm'])->name('login');
    Route::post('/login', [Login::class, 'login'])->name('login.submit');
});

// Authenticated dashboard routes.
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [Dashboard::class, 'index'])->name('dashboard');
    Route::resource('crud', CRUD::class)->names('crud');

    Route::prefix('jed')->name('jed.')->group(function () {
        Route::get('/', Overview::class)->name('overview');

        Route::get('/site', [SiteSettingController::class, 'edit'])->name('site.edit');
        Route::put('/site', [SiteSettingController::class, 'update'])->name('site.update');

        Route::patch('/menu/reorder', [MenuItemController::class, 'reorder'])->name('menu.reorder');
        Route::resource('menu', MenuItemController::class)
            ->parameters(['menu' => 'menuItem'])
            ->except('show');

        Route::get('/sections', [SectionController::class, 'index'])->name('sections.index');
        Route::get('/sections/{section}/edit', [SectionController::class, 'edit'])->name('sections.edit');
        Route::put('/sections/{section}', [SectionController::class, 'update'])->name('sections.update');

        Route::patch('/highlights/reorder', [HighlightController::class, 'reorder'])->name('highlights.reorder');
        Route::resource('highlights', HighlightController::class)->except('show');

        Route::patch('/features/reorder', [FeatureController::class, 'reorder'])->name('features.reorder');
        Route::resource('features', FeatureController::class)->except('show');

        Route::patch('/projects/reorder', [ProjectController::class, 'reorder'])->name('projects.reorder');
        Route::resource('projects', ProjectController::class)->except('show');

        Route::patch('/services/reorder', [ServiceController::class, 'reorder'])->name('services.reorder');
        Route::resource('services', ServiceController::class)->except('show');

        Route::patch('/contact-links/reorder', [ContactLinkController::class, 'reorder'])->name('contact-links.reorder');
        Route::resource('contact-links', ContactLinkController::class)
            ->parameters(['contact-links' => 'contactLink'])
            ->except('show');
    });

    Route::post('/logout', [Login::class, 'logout'])->name('logout');
});

Route::fallback(function () {
    return Inertia::render('Errors/NotFound')->toResponse(request())->setStatusCode(404);
});
