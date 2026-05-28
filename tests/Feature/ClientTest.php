<?php

use App\Models\Client;
use App\Models\User;

test('guests are redirected from clients index', function () {
    $this->get(route('clients.index'))->assertRedirect(route('login'));
});

test('authenticated users can view clients index', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $this->get(route('clients.index'))->assertOk();
});

test('authenticated users can view the create client page', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $this->get(route('clients.create'))->assertOk();
});

test('authenticated users can create a client', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $this->post(route('clients.store'), [
        'name' => 'Acme Corp',
        'email' => 'acme@example.com',
        'phone' => '+1 555 000 0000',
        'currency' => 'USD',
    ])->assertRedirect();

    expect(Client::where('name', 'Acme Corp')->exists())->toBeTrue();
});

test('users cannot view another user\'s client', function () {
    $user = User::factory()->create();
    $other = User::factory()->create();
    $client = Client::factory()->for($other)->create();

    $this->actingAs($user);

    $this->get(route('clients.show', $client))->assertForbidden();
});
