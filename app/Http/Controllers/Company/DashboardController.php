<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $companyId = Auth::guard('company')->id();

        return Inertia::render('Dashboard', [
            'teamCount' => \App\Models\Agent::where('company_id', $companyId)->count(),
            'openConversations' => Conversation::where('company_id', $companyId)->where('status', 'open')->count(),
            'closedConversations' => Conversation::where('company_id', $companyId)->where('status', 'closed')->count(),
        ]);
    }
}
