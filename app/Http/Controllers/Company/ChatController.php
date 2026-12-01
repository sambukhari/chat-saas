<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ChatController extends Controller
{
    public function index()
    {
        $companyId = Auth::guard('company')->id();

        $conversations = Conversation::where('company_id', $companyId)
            ->latest()
            ->get();

        return Inertia::render('Company/Chats/Index', compact('conversations'));
    }
}
