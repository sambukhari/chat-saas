<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class CompanyController extends Controller
{
    public function index()
    {
        $companies = Company::latest()->paginate(10);

        return Inertia::render('Admin/Companies/Index', compact('companies'));
    }

    public function create()
    {
        return Inertia::render('Admin/Companies/Form');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:companies',
            'password' => 'required|min:6',
            'plan' => 'required|string',
        ]);

        Company::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'plan' => $request->plan,
            'is_active' => true,
        ]);

        return redirect()->route('admin.companies.index')
            ->with('success', 'Company created successfully.');
    }

    public function edit(Company $company)
    {
        return Inertia::render('Admin/Companies/Form', compact('company'));
    }

    public function update(Request $request, Company $company)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:companies,email,'.$company->id,
            'plan' => 'required|string',
        ]);

        $company->update([
            'name' => $request->name,
            'email' => $request->email,
            'plan' => $request->plan,
            'is_active' => $request->boolean('is_active'),
        ]);

        return redirect()->route('admin.companies.index')
            ->with('success', 'Company updated successfully.');
    }

    public function destroy(Company $company)
    {
        $company->delete();

        return redirect()->route('admin.companies.index')->with('success', 'Company deleted successfully.');
    }
}
