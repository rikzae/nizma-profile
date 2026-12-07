<?php

use App\Http\Controllers\BirthdayWishController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ProfileController::class, 'index'])->name('home');
Route::post('/wishes', [BirthdayWishController::class, 'store'])->name('wishes.store');
Route::post('/contact', [ContactMessageController::class, 'store'])->name('contact.store');
