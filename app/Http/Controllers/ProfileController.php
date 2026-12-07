<?php

namespace App\Http\Controllers;

use App\Services\BirthdayCycleService;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function index(BirthdayCycleService $birthdayService): Response
    {
        $birthdayState = $birthdayService->getState();
        $wishes = $birthdayService->getActiveWishes($birthdayState);

        $galleryPath = public_path('images/gallery');
        $allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
        
        $galleryPhotos = File::isDirectory($galleryPath)
            ? collect(File::files($galleryPath))
                ->filter(fn ($file) => in_array(strtolower($file->getExtension()), $allowedExtensions))
                ->sortBy(fn ($file) => $file->getFilename(), SORT_NATURAL | SORT_FLAG_CASE)
                ->values()
                ->map(fn ($file, $index) => [
                    'id' => $index + 1,
                    'src' => '/images/gallery/' . $file->getFilename(),
                    'caption' => '',
                ])
                ->all()
            : [];

        return Inertia::render('Home', [
            'birthdayState' => $birthdayState,
            'wishes' => $wishes,
            'galleryPhotos' => $galleryPhotos,
            'contactInfo' => [
                'developer_email' => 'mrikza17@gmail.com',
                'personal_instagram' => 'https://www.instagram.com/nzmpw_?lqvp=MWlxajhjaDh4ZWZjMQ==',
                'personal_tiktok' => 'https://tiktok.com/',
                'sanggar_instagram' => 'https://www.instagram.com/dewamotekar_pro?lqvp=MW1jYXR3OXIzZWh5bw==',
                'sanggar_tiktok' => 'https://www.tiktok.com/@dewamotekar_pro?_r=1&_t=ZS-9C045DFenCB',
            ],
        ]);
    }
}
