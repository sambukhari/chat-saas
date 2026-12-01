<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'companiesCount' => Company::count(),
            'activeCompanies' => Company::where('is_active', true)->count(),
            'agentsCount' => \App\Models\Agent::count(),
        ]);
    }
}
