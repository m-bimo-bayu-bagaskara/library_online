<?php

use App\Http\Controllers\BookController;
use App\Http\Controllers\BookLoanController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\LoanApplicationController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home/Index');
});

Route::prefix('dashboard')->middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('loan-applications')->name('loan-applications.')->group(function () {
        Route::get('/', [LoanApplicationController::class, 'index'])->name('index');
        Route::post('/{bookLoan}/approve', [LoanApplicationController::class, 'approve'])->name('approve');
        Route::post('/{bookLoan}/reject', [LoanApplicationController::class, 'reject'])->name('reject');
    });

    Route::resource('books', BookController::class);
    Route::resource('book-loans', BookLoanController::class);
    Route::resource('customers', CustomerController::class);
    Route::resource('profile', ProfileController::class)->except(['create', 'store']);
});

require __DIR__ . '/auth.php';
