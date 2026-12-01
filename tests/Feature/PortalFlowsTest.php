<?php

namespace Tests\Feature;

use App\Jobs\AiRespondToConversationJob;
use App\Mail\AgentCredentialsMail;
use App\Models\Admin;
use App\Models\Agent;
use App\Models\Company;
use App\Models\CompanySite;
use App\Models\Conversation;
use Database\Seeders\DemoAuthSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PortalFlowsTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DemoAuthSeeder::class);
    }

    public function test_each_portal_can_validate_login_authenticate_and_logout(): void
    {
        foreach (['admin', 'company', 'agent'] as $role) {
            $this->from("/$role/login")->post("/$role/login", ['email' => "$role@demo.com", 'password' => 'incorrect'])
                ->assertRedirect("/$role/login")->assertSessionHasErrors('email');
            $this->post("/$role/login", ['email' => "$role@demo.com", 'password' => '11223344', 'remember' => true])
                ->assertRedirect("/$role/dashboard");
            $this->assertAuthenticated($role);
            $this->post("/$role/logout")->assertRedirect("/$role/login");
            $this->assertGuest($role);
        }
    }

    public function test_company_crud_preserves_validation_plans_and_active_state(): void
    {
        $this->actingAs(Admin::first(), 'admin');
        $this->from('/admin/companies/create')->post('/admin/companies', ['name' => 'Invalid'])->assertSessionHasErrors(['email', 'password', 'plan']);
        $this->post('/admin/companies', ['name' => 'New Company', 'email' => 'new@example.test', 'password' => 'a-password', 'plan' => 'pro'])->assertRedirect('/admin/companies');
        $company = Company::where('email', 'new@example.test')->firstOrFail();
        $this->assertTrue(Hash::check('a-password', $company->password));
        $this->put('/admin/companies/'.$company->id, ['name' => 'Renamed Company', 'email' => $company->email, 'plan' => 'enterprise', 'is_active' => false])->assertRedirect('/admin/companies');
        $this->assertDatabaseHas('companies', ['id' => $company->id, 'name' => 'Renamed Company', 'plan' => 'enterprise', 'is_active' => 0]);
        $this->delete('/admin/companies/'.$company->id)->assertRedirect('/admin/companies');
        $this->assertDatabaseMissing('companies', ['id' => $company->id]);
    }

    public function test_company_can_manage_sites_and_invite_and_remove_agents_with_email(): void
    {
        Mail::fake();
        $company = Company::first();
        $this->actingAs($company, 'company');
        $this->post('/company/sites', ['domain' => 'example.test'])->assertRedirect('/company/sites');
        $site = CompanySite::where('domain', 'example.test')->firstOrFail();
        $this->assertSame($company->id, $site->company_id);
        $this->assertNotEmpty($site->widget_key);
        $this->from('/company/agents/create')->post('/company/agents', ['name' => 'New Agent', 'email' => 'new-agent@example.test', 'password' => 'a-password'])
            ->assertRedirect('/company/agents/create')->assertSessionHas('success');
        $agent = Agent::where('email', 'new-agent@example.test')->firstOrFail();
        $this->assertSame($company->id, $agent->company_id);
        Mail::assertSent(AgentCredentialsMail::class, fn ($mail) => $mail->hasTo($agent->email) && $mail->plainPassword === 'a-password');
        $this->delete('/company/agents/'.$agent->id)->assertRedirect();
        $this->delete('/company/sites/'.$site->id)->assertRedirect();
        $this->assertDatabaseMissing('agents', ['id' => $agent->id]);
        $this->assertDatabaseMissing('company_sites', ['id' => $site->id]);
    }

    public function test_agent_chat_lifecycle_keeps_json_contracts_and_unread_counts(): void
    {
        $agent = Agent::first();
        $site = CompanySite::create(['company_id' => $agent->company_id, 'domain' => 'example.test', 'widget_key' => Str::uuid()]);
        $chat = Conversation::create(['company_id' => $agent->company_id, 'company_site_id' => $site->id, 'uuid' => Str::uuid(), 'status' => 'open', 'visitor_name' => 'Alex']);
        $visitorMessage = $chat->messages()->create(['sender_type' => 'visitor', 'message' => 'Can you help?']);
        $this->actingAs($agent, 'agent');
        $this->get('/agent/chats')->assertInertia(fn (Assert $page) => $page->where('totalUnread', 1)->where('agentSites.0.unread_count', 1));
        $this->get('/agent/chats/'.$chat->id)->assertOk();
        $this->assertDatabaseHas('messages', ['id' => $visitorMessage->id, 'is_read' => 1]);
        $this->postJson('/agent/chats/'.$chat->id.'/reply', ['message' => 'Before joining'])->assertForbidden();
        $this->postJson('/agent/chats/'.$chat->id.'/join')->assertOk()->assertJsonPath('message.sender_type', 'system');
        $this->postJson('/agent/chats/'.$chat->id.'/reply', ['message' => "Happy to help.\nWhat do you need?"])->assertOk()->assertJsonPath('message.sender_type', 'agent');
        $this->getJson('/agent/chats/'.$chat->id.'/fetch-new?after_id='.$visitorMessage->id)->assertOk()->assertJsonCount(2, 'messages');
        $this->postJson('/agent/chats/'.$chat->id.'/leave')->assertOk();
        $this->assertDatabaseHas('conversations', ['id' => $chat->id, 'assigned_agent_id' => null]);
        $this->postJson('/agent/chats/'.$chat->id.'/join')->assertOk();
        $this->postJson('/agent/chats/'.$chat->id.'/close')->assertOk();
        $this->assertDatabaseHas('conversations', ['id' => $chat->id, 'status' => 'closed']);
    }

    public function test_company_and_agent_cannot_access_another_tenants_data(): void
    {
        $other = Company::create(['name' => 'Other', 'email' => 'other@example.test', 'password' => Hash::make('password'), 'plan' => 'free', 'is_active' => true]);
        $site = CompanySite::create(['company_id' => $other->id, 'domain' => 'other.test', 'widget_key' => Str::uuid()]);
        $chat = Conversation::create(['company_id' => $other->id, 'company_site_id' => $site->id, 'uuid' => Str::uuid(), 'status' => 'open']);
        $this->actingAs(Company::where('email', 'company@demo.com')->first(), 'company')->delete('/company/sites/'.$site->id)->assertForbidden();
        $this->actingAs(Agent::first(), 'agent');
        $this->get('/agent/chats?site='.$site->id)->assertNotFound();
        $this->get('/agent/chats/'.$chat->id)->assertForbidden();
        $this->postJson('/agent/chats/'.$chat->id.'/join')->assertForbidden();
        $this->postJson('/agent/chats/'.$chat->id.'/reply', ['message' => 'No access'])->assertForbidden();
    }

    public function test_embedded_widget_can_start_send_resume_and_end_and_still_dispatch_ai_jobs(): void
    {
        Bus::fake();
        Mail::fake();
        $site = CompanySite::create(['company_id' => Company::first()->id, 'domain' => 'example.test', 'widget_key' => Str::uuid()]);
        $this->withHeader('Origin', 'https://example.test');
        $query = '?key='.$site->widget_key;
        $this->getJson('/api/widget/validate'.$query)->assertOk()->assertJsonPath('valid', true);
        $start = $this->postJson('/api/widget/start'.$query, ['name' => 'Alex', 'email' => 'alex@example.test'])->assertOk()->assertJsonPath('handled_by', 'ai');
        $uuid = $start->json('uuid');
        $this->postJson('/api/widget/message'.$query, ['uuid' => $uuid, 'message' => 'Hello'])->assertOk()->assertJsonPath('ok', true);
        Bus::assertDispatched(AiRespondToConversationJob::class);
        $this->getJson('/api/widget/resume'.$query.'&uuid='.$uuid)->assertOk()->assertJsonPath('valid', true);
        $this->getJson('/api/widget/messages'.$query.'&uuid='.$uuid)->assertOk()->assertJsonStructure(['messages' => [['id', 'text', 'sender_type']]]);
        $this->postJson('/api/widget/end'.$query, ['uuid' => $uuid])->assertOk();
        $this->assertDatabaseHas('conversations', ['uuid' => $uuid, 'status' => 'closed']);
        $this->get('/widget/ezead-chat.js')->assertOk()->assertHeader('Content-Type', 'application/javascript; charset=UTF-8');
    }
}
