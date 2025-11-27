<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BookLoanItem extends Model
{
    /** @use HasFactory<\Database\Factories\BookLoanItemFactory> */
    use HasFactory;

    protected $table = 'book_loan_items';

    protected $fillable = [
        'book_loan_id',
        'book_id',
        'quantity',
    ];

    public function bookLoan(): BelongsTo
    {
        return $this->belongsTo(BookLoan::class);
    }

    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class);
    }

    public function scopeByBookLoanId(Builder $query, int $bookLoanId): Builder
    {
        return $query->where('book_loan_id', $bookLoanId);
    }

    public function scopeByBookId(Builder $query, int $bookId): Builder
    {
        return $query->where('book_id', $bookId);
    }
}
