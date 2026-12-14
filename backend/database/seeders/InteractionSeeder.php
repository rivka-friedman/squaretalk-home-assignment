<?php

namespace Database\Seeders;

use App\Models\Contact;
use App\Models\Interaction;
use Illuminate\Database\Seeder;

class InteractionSeeder extends Seeder
{
    public function run(): void
    {
        $contacts = Contact::all()->keyBy('email');

        $interactions = [
            [
                'contact_email' => 'john@example.com',
                'type' => 'call',
                'timestamp' => '2026-12-10 10:00:00',
                'note' => 'Discussed the new proposal.',
            ],
            [
                'contact_email' => 'john@example.com',
                'type' => 'email',
                'timestamp' => '2026-12-11 14:30:00',
                'note' => 'Sent a follow-up email.',
            ],
            [
                'contact_email' => 'sarah@example.com',
                'type' => 'meeting',
                'timestamp' => '2026-12-12 09:00:00',
                'note' => 'Product demonstration.',
            ],
            [
                'contact_email' => 'david@example.com',
                'type' => 'call',
                'timestamp' => '2026-12-13 16:00:00',
                'note' => null,
            ],
        ];

        foreach ($interactions as $interaction) {
            $contact = $contacts[$interaction['contact_email']];

            Interaction::updateOrCreate(
                [
                    'contact_id' => $contact->id,
                    'type' => $interaction['type'],
                    'timestamp' => $interaction['timestamp'],
                ],
                [
                    'note' => $interaction['note'],
                ]
            );
        }
    }
}