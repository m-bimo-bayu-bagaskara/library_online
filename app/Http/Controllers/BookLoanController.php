<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\BookLoan;
use App\Models\User;
use App\Http\Requests\StoreBookLoanRequest;
use App\Http\Requests\UpdateBookLoanRequest;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Exception;

class BookLoanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();
        if ($user->role == 'admin') {
            $bookLoans = BookLoan::byAdminId($user->id)
                ->with(['customer', 'bookLoanItems.book'])->get();
        } else {
            $bookLoans = BookLoan::byCustomerId($user->id)
                ->with(['bookLoanItems.book'])
                ->get();
        }

        return Inertia::render('Dashboard/BookLoans/Index', compact('bookLoans'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        /**
         * @var User
         */
        $user = Auth::user();
        if ($user->role == 'admin') {
            abort(403);
        }
        $books = Book::all();
        return Inertia::render(
            'Dashboard/BookLoans/Create',
            compact('books')
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBookLoanRequest $request)
    {
        //
        try {
            DB::beginTransaction();
            $validated = $request->validated();

            $bookLoan = BookLoan::create([
                'customer_id' => Auth::id(),
                'loaned_at' => $validated['loaned_at'],
                'due_date' => $validated['due_date'] ?? null,
                'status' => 'pending',
            ]);

            foreach ($validated['books'] as $bookData) {
                $bookLoan->bookLoanItems()->create([
                    'book_id' => $bookData['id'],
                    'quantity' => $bookData['quantity'],
                ]);
            }
            DB::commit();

            return redirect()
                ->route('book-loans.index')
                ->with('success', 'Book loan created successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(BookLoan $bookLoan)
    {
        $bookLoan->load([
            'admin',
            'bookLoanItems',
            'bookLoanItems.book',
            'customer'
        ]);
        return Inertia::render(
            'Dashboard/BookLoans/Show',
            [
                'bookLoan' => $bookLoan,
                'bookLoanItems' => $bookLoan->bookLoanItems,
            ]
        );
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(BookLoan $bookLoan)
    {
        $user = Auth::user();

        if ($user->role !== 'admin' && $bookLoan->status !== 'pending') {
            return redirect()
                ->route('book-loans.index')
                ->with('error', 'You can only edit pending loan applications.');
        }

        if ($user->role === 'admin' && $bookLoan->status === 'pending') {
            return redirect()
                ->route('book-loans.index')
                ->with('error', 'Pending loans must be approved or rejected first.');
        }

        $bookLoan->load(['bookLoanItems.book', 'customer']);
        $books = Book::all();

        return Inertia::render(
            'Dashboard/BookLoans/Edit',
            [
                'bookLoan' => $bookLoan,
                'bookLoanItems' => $bookLoan->bookLoanItems,
                'books' => $books,
                'isAdmin' => $user->role === 'admin',
            ]
        );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBookLoanRequest $request, BookLoan $bookLoan)
    {
        try {
            DB::beginTransaction();
            $validated = $request->validated();
            $user = Auth::user();

            if ($user->role === 'admin') {
                $bookLoan->update([
                    'loaned_at' => $validated['loaned_at'],
                    'due_date' => $validated['due_date'] ?? null,
                    'pickup_at' => $validated['pickup_at'] ?? null,
                    'return_date' => $validated['return_date'] ?? null,
                    'status' => $validated['status'],
                ]);
            } else {
                $bookLoan->update([
                    'loaned_at' => $validated['loaned_at'],
                    'due_date' => $validated['due_date'] ?? null,
                ]);

                $bookLoan->bookLoanItems()->delete();
                foreach ($validated['books'] as $bookData) {
                    $bookLoan->bookLoanItems()->create([
                        'book_id' => $bookData['id'],
                        'quantity' => $bookData['quantity'],
                    ]);
                }
            }

            DB::commit();

            return redirect()
                ->route('book-loans.index')
                ->with('success', 'Book loan updated successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BookLoan $bookLoan)
    {
        try {
            DB::beginTransaction();
            $bookLoan->bookLoanItems()->delete();
            $bookLoan->delete();
            DB::commit();

            return redirect()
                ->route('book-loans.index')
                ->with('success', 'Book loan deleted successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }
}
