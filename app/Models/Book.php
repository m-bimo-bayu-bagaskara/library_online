<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    /** @use HasFactory<\Database\Factories\BookFactory> */
    use HasFactory;

    protected $table = 'books';
    protected $fillable = [
        'title',
        'author',
        'isbn',
        'published_date',
    ];

    public function bookLoanItems()
    {
        return $this->hasMany(BookLoanItem::class);
    }
}
