<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use App\Http\Requests\StoreContactRequest;
use App\Http\Requests\UpdateContactRequest;

class ContactController extends Controller
{
    public function index(Request $request)
    {
        $contacts = Contact::query()
            ->when($request->search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('company', 'like', "%{$search}%");
                });
            })
            ->when($request->company, function ($query, $company) {
                $query->where('company', $company);
            })
            ->orderBy('name')
            ->paginate(10);

        return response()->json($contacts);
    }

    public function show(Contact $contact)
    {
        $contact->load([
            'interactions' => function ($query) {
                $query->orderByDesc('timestamp')->take(5); // task does not define how many interactions to return. Should be configurable.
            }
        ]);
        return response()->json($contact);
    }

    public function store(StoreContactRequest $request)
    {
        $contact = Contact::create($request->validated());

        return response()->json($contact, 201);
    }

    public function update(UpdateContactRequest $request, Contact $contact)
    {
        $contact->update($request->validated());

        return response()->json($contact);
    }

    // soft delete, will update deleted_at column to current timestamp
    public function destroy(Contact $contact)
    {
        $contact->delete();

        return response()->noContent();
    }
}