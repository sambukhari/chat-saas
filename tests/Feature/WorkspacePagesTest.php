<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Agent;
use App\Models\Company;
use App\Models\CompanySite;
use App\Models\Conversation;
use Database\Seeders\DemoAuthSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class WorkspacePagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_pages_and_all_login_portals_use_inertia(): void
    {
        $this->get('/')->assertInertia(fn (Assert $page) => $page->component('Welcome'));
        $this->get('/login')->assertRedirect('/agent/login');
        foreach (['admin', 'company', 'agent'] as $role) {
            $this->get("/$role/login")->assertInertia(fn (Assert $page) => $page->component('Auth/Login')->where('role', $role));
            $this->get("/$role/dashboard")->assertRedirect("/$role/login");
        }
    }

    public function test_admin_pages_render_with_platform_data(): void
    {
        $this->seed(DemoAuthSeeder::class);
        $this->actingAs(Admin::first(), 'admin');
        $pages = [
            '/admin/dashboard' => 'Dashboard',
            '/admin/companies' => 'Admin/Companies/Index',
            '/admin/companies/create' => 'Admin/Companies/Form',
            '/admin/companies/'.Company::first()->id.'/edit' => 'Admin/Companies/Form',
        ];
        foreach ($pages as $url => $component) {
            $this->get($url)->assertOk()->assertInertia(fn (Assert $page) => $page
                ->component($component)->where('auth.role', 'admin')->where('auth.companyName', 'Platform management')->missing('auth.user.password'));
        }
    }

    public function test_company_pages_render_with_empty_collections(): void
    {
        $this->seed(DemoAuthSeeder::class);
        $this->actingAs(Company::first(), 'company');
        $pages = [
            '/company/dashboard' => 'Dashboard',
            '/company/sites' => 'Company/Sites/Index',
            '/company/sites/create' => 'Company/Sites/Form',
            '/company/agents' => 'Company/Agents/Index',
            '/company/agents/create' => 'Company/Agents/Form',
            '/company/chats' => 'Company/Chats/Index',
        ];
        foreach ($pages as $url => $component) {
            $this->get($url)->assertOk()->assertInertia(fn (Assert $page) => $page->component($component)->where('auth.role', 'company'));
        }
    }

    public function test_agent_inbox_supports_all_sites_and_conversations_without_messages(): void
    {
        $this->seed(DemoAuthSeeder::class);
        $agent = Agent::first();
        $site = CompanySite::create(['company_id' => $agent->company_id, 'domain' => 'example.test', 'widget_key' => Str::random(32)]);
        $conversation = Conversation::create(['company_id' => $agent->company_id, 'company_site_id' => $site->id, 'uuid' => Str::uuid(), 'status' => 'open', 'visitor_name' => 'Alex Morgan']);
        $this->actingAs($agent, 'agent');
        $this->get('/agent/dashboard')->assertInertia(fn (Assert $page) => $page->component('Dashboard')->where('sitesCount', 1));
        $this->get('/agent/chats')->assertInertia(fn (Assert $page) => $page->component('Agent/Chats/Index')->where('site', null)->has('conversations', 1)->has('conversations.0.messages', 0));
        $this->get('/agent/chats?site='.$site->id)->assertInertia(fn (Assert $page) => $page->where('site.domain', 'example.test'));
        $this->get('/agent/chats?status=closed')->assertInertia(fn (Assert $page) => $page->has('conversations', 0));
        $this->get('/agent/chats/'.$conversation->id)->assertInertia(fn (Assert $page) => $page->component('Agent/Chats/Show')->where('conversation.visitor_name', 'Alex Morgan')->where('conversation.site.domain', 'example.test'));
    }

    public function test_portal_guard_is_resolved_by_route_when_multiple_roles_are_authenticated(): void
    {
        $this->seed(DemoAuthSeeder::class);
        $this->actingAs(Admin::first(), 'admin')->actingAs(Company::first(), 'company')->actingAs(Agent::first(), 'agent');
        foreach (['admin', 'company', 'agent'] as $role) {
            $this->get("/$role/dashboard")->assertInertia(fn (Assert $page) => $page->where('auth.role', $role));
        }
    }
}
