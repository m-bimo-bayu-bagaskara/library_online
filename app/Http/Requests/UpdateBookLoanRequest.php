<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class UpdateBookLoanRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $user = Auth::user();

        if ($user->role === 'admin') {
            return [
                'loaned_at' => ['required', 'date'],
                'due_date' => ['nullable', 'date', 'after_or_equal:loaned_at'],
                'pickup_at' => ['nullable', 'date'],
                'return_date' => ['nullable', 'date'],
                'status' => ['required', 'in:on_loan,returned,overdue'],
            ];
        }

        return [
            'loaned_at' => ['required', 'date'],
            'due_date' => ['nullable', 'date', 'after_or_equal:loaned_at'],
            'books' => ['required', 'array', 'min:1'],
            'books.*.id' => ['required', 'exists:books,id'],
            'books.*.quantity' => ['required', 'integer', 'min:1'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array
     */
    public function messages(): array
    {
        return [
            'loaned_at.required' => 'Loan date is required.',
            'loaned_at.date' => 'Loan date must be a valid date.',
            'due_date.date' => 'Due date must be a valid date.',
            'due_date.after_or_equal' => 'Due date must be equal or after loan date.',
            'books.required' => 'At least one book must be selected.',
            'books.min' => 'At least one book must be selected.',
            'books.*.id.required' => 'Book selection is required.',
            'books.*.id.exists' => 'Selected book does not exist.',
            'books.*.quantity.required' => 'Quantity is required.',
            'books.*.quantity.integer' => 'Quantity must be a number.',
            'books.*.quantity.min' => 'Quantity must be at least 1.',
            'status.required' => 'Status is required.',
            'status.in' => 'Invalid status selected.',
        ];
    }
}
