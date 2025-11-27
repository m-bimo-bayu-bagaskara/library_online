<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\BookLoan;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class LoanApplicationController extends Controller
{
    //
    public function index()
    {
        $user = Auth::user();
        if ($user->role == 'admin') {
            $bookLoans = BookLoan::pending()
                ->with(['customer', 'bookLoanItems.book'])
                ->get();
        } else {
            $bookLoans = BookLoan::pending()
                ->byCustomerId($user->id)
                ->with(['bookLoanItems.book'])
                ->get();
        }

        return Inertia::render('Dashboard/LoanApplications/Index', compact('bookLoans'));
    }
    public function approve(BookLoan $bookLoan)
    {
        try {
            DB::beginTransaction();

            $bookLoan->update([
                'status' => 'on_loan',
                'admin_id' => Auth::id(),
                'loaned_at' => now(),
            ]);

            DB::commit();

            return redirect()
                ->back()
                ->with('success', 'Loan application approved successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->with('error', 'Failed to approve loan application.');
        }
    }

    public function reject(Request $request, BookLoan $bookLoan)
    {
        $request->validate([
            'rejection_reason' => 'nullable|string|max:500',
        ]);

        try {
            DB::beginTransaction();

            $bookLoan->update([
                'status' => 'rejected',
            ]);

            DB::commit();

            return redirect()
                ->back()
                ->with('success', 'Loan application rejected.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->with('error', 'Failed to reject loan application.');
        }
    }
}
