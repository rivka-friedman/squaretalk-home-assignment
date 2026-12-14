<?php

namespace Database\Seeders;

use App\Models\Contact;
use Illuminate\Database\Seeder;

class ContactSeeder extends Seeder
{
    public function run(): void
    {
        $contacts = [
            [
                'name' => 'John Smith',
                'email' => 'john@example.com',
                'phone' => '050-1234567',
                'company' => 'Acme Inc.',
            ],
            [
                'name' => 'Sarah Johnson',
                'email' => 'sarah@example.com',
                'phone' => '050-2345678',
                'company' => 'Tech Solutions',
            ],
            [
                'name' => 'David Brown',
                'email' => 'david@example.com',
                'phone' => null,
                'company' => 'Global Services',
            ],
        ];

        foreach ($contacts as $contact) {
            Contact::updateOrCreate(
                ['email' => $contact['email']],
                $contact
            );
        }
    }
}