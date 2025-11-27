<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBookLoanRequest extends FormRequest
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
        return [
            'loaned_at' => ['required', 'date'],
            'due_date' => ['nullable', 'date'],
            'books' => ['required', 'array'],
            'books.*.id' => ['exists:books,id'],
            'books.*.quantity' => ['required', 'integer', 'min:1'],
        ];
    }
}
