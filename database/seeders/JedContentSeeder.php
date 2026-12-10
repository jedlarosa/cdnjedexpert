<?php

namespace Database\Seeders;

use App\Models\ContactLink;
use App\Models\Feature;
use App\Models\Highlight;
use App\Models\MenuItem;
use App\Models\Project;
use App\Models\Section;
use App\Models\Service;
use App\Models\SiteSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class JedContentSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedMedia();

        SiteSetting::query()->updateOrCreate(
            ['id' => 1],
            [
                'full_name' => 'Jan Evan Dominic La Rosa',
                'brand_first_name' => 'Jan Evan',
                'brand_last_name' => 'Dominic La Rosa',
                'logo' => 'jed/site/jed-logo.png',
                'favicon' => 'jed/site/favicon.ico',

                'header_button_label' => 'Contact Me',
                'header_button_link' => '#contactme',
                'header_button_icon' => 'jed/site/tel.png',

                'hero_marquee_text' => 'JAN EVAN DOMINIC LA ROSA',
                'hero_eyebrow' => 'Jan Evan Dominic La Rosa',
                'hero_headline' => 'Senior Expert Full Stack Developer & UI/UX Designer | Websites & Apps',
                'hero_button_label' => 'Book a Call',
                'hero_button_url' => 'https://calendly.com/cyberwrath14/30min',
                'hero_image' => 'jed/site/Robot.webp',
                'hero_image_alt' => 'Robot',
                'hero_video' => 'jed/site/abstract-cubic-shape-morphing-with-rainbow-refract.mp4',
                'hero_description' => 'Designing and building user-friendly websites with proven web development strategies that are visually appealing, easy to navigate, and built for real-world use.',

                'about_image' => 'jed/site/jedpic.webp',
                'about_image_alt' => 'Jan Evan Dominic La Rosa, Jed Expert',
                'about_button_label' => 'Visit LinkedIn Profile',
                'about_button_url' => 'https://www.linkedin.com/in/jan-evan-dominic-la-rosa-b3951128/',

                'project_button_label' => 'Live Website',
                'service_button_label' => 'Book Now',

                'contact_form_heading' => "Let's Get in Touch",
                'contact_consent_text' => 'By checking this box, you agree to share the information provided above for communication and project discussion purposes.',
                'form_submit_label' => 'Submit Form',
                'form_endpoint' => 'https://api.cyberwrath.tech/send-email.php',
                'turnstile_sitekey' => '0x4AAAAAACJTm88ipWsxCACL',
                'form_success_message' => 'Form successfully submitted!',
                'find_me_options' => [
                    'Google',
                    'Upwork',
                    'Social Media',
                    'Friends',
                    'Family',
                ],
                'extra_service_options' => [
                    'Email Marketing',
                    'Social Media Marketing',
                    'Virtual Assistant',
                    'Content Writers',
                    'Digital Marketing',
                    'SEO and SEM',
                    'Not at this time',
                ],

                'footer_text' => 'Jan Evan Dominic La Rosa. All Rights Reserved.',

                'seo_title' => 'Jan Evan Dominic La Rosa: Freelance Full Stack Developer | UI/UX Designer',
                'seo_description' => 'I’m a senior freelance full-stack developer who builds secure, high-performing websites & apps using WordPress, Laravel, PHP, Vue.js, and more.',
                'seo_keywords' => 'Full Stack Developer, UI/UX Designer, WordPress, Laravel, Vue.js, PHP, Freelance Web Developer',
                'og_image' => 'jed/site/jedpic.webp',
                'canonical_url' => 'https://jed.expert/',

                'blog_source_url' => 'https://cyberwrath.tech/wp-json/wp/v2',
            ]
        );

        $menuItems = [
            ['label' => 'HOME', 'href' => '#home'],
            ['label' => 'ABOUT ME', 'href' => '#aboutme'],
            ['label' => 'PROJECTS', 'href' => '#projects'],
            ['label' => 'SERVICES', 'href' => '#services'],
        ];

        foreach ($menuItems as $index => $item) {
            MenuItem::query()->updateOrCreate(
                ['href' => $item['href']],
                [
                    'label' => $item['label'],
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ]
            );
        }

        $sections = [
            [
                'key' => 'about',
                'anchor' => 'aboutme',
                'title' => 'ABOUT ME',
                'description' => "I'm a freelance full-stack developer and UI/UX designer with 15+ years of experience creating custom websites and web applications. I've worked on projects across various industries, including real estate, health, finance, law, gaming, & e-commerce.",
                'icon' => 'jed/sections/icon-aboutme.webp',
            ],
            [
                'key' => 'projects',
                'anchor' => 'projects',
                'title' => 'PROJECTS',
                'description' => 'A <strong>collection</strong> of AI-powered apps, e-commerce platforms, and more— showcasing my expertise in full-stack development, UI/UX design, and scalable digital solutions.',
                'icon' => 'jed/sections/icon-projects.webp',
            ],
            [
                'key' => 'services',
                'anchor' => 'services',
                'title' => 'SERVICES',
                'description' => 'Explore my <strong>full-stack development</strong> services, built on a clear development process that ensures every project is planned, designed, developed, and delivered with quality.',
                'icon' => 'jed/sections/icon-services.webp',
            ],
            [
                'key' => 'contact',
                'anchor' => 'contactme',
                'title' => 'CONTACT',
                'description' => 'Have a project in mind or need expert guidance? I’m here to help. <strong>Let’s collaborate</strong> to create innovative, high-performing digital solutions tailored to your needs.',
                'icon' => 'jed/sections/icon-contact.webp',
            ],
        ];

        foreach ($sections as $index => $section) {
            Section::query()->updateOrCreate(
                ['key' => $section['key']],
                [
                    'anchor' => $section['anchor'],
                    'title' => $section['title'],
                    'description' => $section['description'],
                    'icon' => $section['icon'],
                    'sort_order' => $index + 1,
                ]
            );
        }

        $highlights = [
            [
                'title' => 'FULL-STACK DEVELOPMENT',
                'description' => 'Building high-performance websites and web apps with PHP, Laravel, React, and more.',
                'image' => 'jed/highlights/Full-Stack-Development.webp',
            ],
            [
                'title' => 'UI/UX, WORDPRESS & LARAVEL',
                'description' => 'Designing Figma interfaces, custom WordPress themes/plugins, & front-end development.',
                'image' => 'jed/highlights/UIUX-WordPress-and-laravel.webp',
            ],
            [
                'title' => 'ARTIFICIAL INTELLIGENCE',
                'description' => 'Creating AI-powered apps, optimizing performance, and integrating smart APIs.',
                'image' => 'jed/highlights/artificial-intelligence.webp',
            ],
            [
                'title' => 'CYBERSECURITY SYSTEMS',
                'description' => 'Developing secure, scalable e-commerce, real estate, and membership sites.',
                'image' => 'jed/highlights/Cybersecurity-Systems.webp',
            ],
        ];

        foreach ($highlights as $index => $highlight) {
            Highlight::query()->updateOrCreate(
                ['title' => $highlight['title']],
                [
                    'description' => $highlight['description'],
                    'image' => $highlight['image'],
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ]
            );
        }

        $features = [
            [
                'title' => 'Professional',
                'description' => 'An expert freelancer with a strong track record of delivering quality projects since 2010, I’ve worked with clients ranging from small businesses to established companies.',
            ],
            [
                'title' => 'Tech Expertise',
                'description' => "Expert in website implementation, cutting-edge technologies, and industry's best practices to deliver innovative, high-performance solutions.",
            ],
            [
                'title' => 'Client Focused',
                'description' => 'Dedicated to high-quality results, meeting deadlines, and exceeding expectations with a personalized approach.',
            ],
            [
                'title' => 'Custom Solutions',
                'description' => 'Adaptable to diverse projects, ensuring scalability, efficiency, and long-term business growth.',
            ],
        ];

        foreach ($features as $index => $feature) {
            Feature::query()->updateOrCreate(
                ['title' => $feature['title']],
                [
                    'description' => $feature['description'],
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ]
            );
        }

        $projects = [
            [
                'title' => 'Lacuna Web',
                'completed_on' => '2025-02-15',
                'image' => 'jed/projects/lacuna-web.webp',
                'background' => 'jed/projects/lucena-web-bg.jpg',
                'full_image' => 'jed/projects/lacuna-website.png',
                'description' => 'Delivers expert web development and marketing solutions to elevate your digital presence in Vancouver, BC.',
                'link' => 'https://lacuna.cyberwrath.tech/',
            ],
            [
                'title' => 'Bits Lab',
                'completed_on' => '2025-07-09',
                'image' => 'jed/projects/bits-lab.webp',
                'background' => 'jed/projects/bits-lab-bg.jpg',
                'full_image' => 'jed/projects/bits-lab-website.jpg',
                'description' => 'The daily grind with AI, keeping customers happy and your workflow seamless, so you can focus on the bigger picture.',
                'link' => 'https://www.figma.com/proto/aXup0GOvKsmjlLwd8XDZjO/Bits-Lab-Website?node-id=182-1124',
            ],
            [
                'title' => 'Insightful CFO',
                'completed_on' => '2025-07-04',
                'image' => 'jed/projects/Insightful-CFO-web.png',
                'background' => 'jed/projects/Insightful-CFO-bg.jpg',
                'full_image' => 'jed/projects/InsightfulCFO-website.png',
                'description' => 'One app, endless solutions—easily find certified and reliable service providers for your home projects.',
                'link' => 'https://hindol-first-project.cyberwrath.tech/',
            ],
            [
                'title' => 'SCOTTSDALE PREMIER IV',
                'completed_on' => '2024-09-16',
                'image' => 'jed/projects/Scottsdale-Premier-IV.png',
                'background' => 'jed/projects/Scottsdale-Premier-IV-bg.jpg',
                'full_image' => 'jed/projects/scottsdale-premier-iv-website.jpg',
                'description' => 'Scottsdale Premier IV offers cutting-edge integrative health solutions to optimize wellness and longevity in Arizona.',
                'link' => 'https://scottsdaleproject-1.cyberwrath.tech/',
            ],
            [
                'title' => 'Cyberwrath',
                'completed_on' => '2023-11-21',
                'image' => 'jed/projects/Cyberwrath-web.png',
                'background' => 'jed/projects/Cyberwrath-bg.jpg',
                'full_image' => 'jed/projects/cyberwrath-website.jpg',
                'description' => 'Designed and developed a modern dark-mode website featuring custom UI, responsive layouts, and performance optimization.',
                'link' => 'https://cyberwrath.tech/',
            ],
            [
                'title' => 'Lift Cannabis',
                'completed_on' => '2025-06-19',
                'image' => 'jed/projects/LiftCannabis-web.png',
                'background' => 'jed/projects/LiftCannabis-bg.jpg',
                'full_image' => 'jed/projects/LiftCannabis-website.png',
                'description' => 'I have designed this in Figma for Ecommerce Web Development in WordPress.',
                'link' => 'https://www.figma.com/proto/YLA2SzFqsnuHrKPDtj7bMV/Lift-Cannabis-Website?node-id=1-2&t=D7JHta1JR0xyI36e-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2',
            ],
            [
                'title' => 'Sol Space Homes Real Estate',
                'completed_on' => '2025-06-04',
                'image' => 'jed/projects/SolSpaceHomesRealEstate-web.png',
                'background' => 'jed/projects/SolSpaceHomesRealEstate-bg.jpg',
                'full_image' => 'jed/projects/SolSpaceHomesRealEstate-website.png',
                'description' => 'I have designed this in Figma for Ecommerce Web Development in WordPress.',
                'link' => 'https://lacuna-solspacehomes.cyberwrath.tech/',
            ],
        ];

        foreach ($projects as $index => $project) {
            Project::query()->updateOrCreate(
                ['title' => $project['title']],
                array_merge($project, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }

        $services = [
            [
                'title' => 'GRAPHIC DESIGN AND UI/UX WEB DESIGN',
                'slug' => 'ui-ux-design-and-prototyping',
                'icon' => 'jed/services/UI-UX-Design-and-Prototyping.webp',
                'description' => 'Creating visually stunning, intuitive, and highly engaging Figma web designs that captivate users, improve conversions, and provide smooth, interactive experiences.',
                'form_title' => 'UI/UX Design & Prototyping',
                'form_question' => 'Please let us know what designs you need',
            ],
            [
                'title' => 'Custom WordPress Development',
                'slug' => 'custom-wordpress-development',
                'icon' => 'jed/services/Custom-WordPress-Development.webp',
                'description' => 'Crafting bespoke WordPress themes and plugins to enhance functionality, performance, and user experience, ensuring seamless integration and easy management.',
                'form_title' => 'Custom WordPress Development',
                'form_question' => 'Please briefly explain why you need a website. What are your goals?',
            ],
            [
                'title' => 'PHP Web Applications',
                'slug' => 'php-web-applications',
                'icon' => 'jed/services/PHP-Web-Applications.webp',
                'description' => 'Developing tailored PHP solutions to meet unique business needs, ensuring scalability, security, and optimal performance for dynamic and data-driven websites.',
                'form_title' => 'PHP Web Applications',
                'form_question' => 'Please briefly explain why you need a web application for your business. What are your goals?',
            ],
            [
                'title' => 'Full-Stack Development',
                'slug' => 'full-stack-development',
                'icon' => 'jed/services/Full-Stack-Development.webp',
                'description' => 'Expertise in Laravel, Inertia, Node, Vue, Next.js, and more, covering both client-side and server-side development to build robust, high-performance applications that power modern businesses.',
                'form_title' => 'Full-Stack Development',
                'form_question' => 'Please briefly explain why do you need custom solutions. What are your end goals?',
            ],
            [
                'title' => 'E-commerce & CMS Solutions',
                'slug' => 'e-commerce-and-cms-solutions',
                'icon' => 'jed/services/E-commerce-and-CMS-Solutions.webp',
                'description' => 'Building high-converting online stores and easy-to-manage websites using WordPress, WooCommerce, Shopify, and custom Headless CMS platforms—optimized for speed, mobile checkout, and SEO.',
                'form_title' => 'E-commerce & CMS Solutions',
                'form_question' => 'What are you planning to sell online?',
            ],
            [
                'title' => 'API & AI Integrations',
                'slug' => 'api-and-ai-integrations',
                'icon' => 'jed/services/API-and-AI-Integrations.webp',
                'description' => 'Seamlessly integrating APIs like ChatGPT and optimizing websites for speed, SEO, and enhanced functionality, improving automation and user engagement.',
                'form_title' => 'API & AI Integrations',
                'form_question' => 'Please let me know what API or AI you wish to integrate to your website.',
            ],
            [
                'title' => 'Cybersecurity & Data Protection',
                'slug' => 'cybersecurity-and-data-protection',
                'icon' => 'jed/services/Cybersecurity-and-Data-Protection.webp',
                'description' => 'Implementing advanced security measures to safeguard client data, prevent cyber threats, and ensure website reliability, compliance, and trust.',
                'form_title' => 'Cybersecurity & Data Protection',
                'form_question' => 'What cybersecurity and data protection designs do you need?',
            ],
            [
                'title' => 'Artificial Intelligence Development',
                'slug' => 'artificial-intelligence-development',
                'icon' => 'jed/services/Artificial-Intelligence-Development.webp',
                'description' => 'Leverage advanced AI techniques to automate tasks, enhance user experiences, and optimize business operations with intelligent, seamless, and scalable solutions.',
                'form_title' => 'Artificial Intelligence Development',
                'form_question' => 'What kind of artificial intelligence you wish to develop with?',
            ],
        ];

        foreach ($services as $index => $service) {
            Service::query()->updateOrCreate(
                ['slug' => $service['slug']],
                array_merge($service, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }

        $contactLinks = [
            [
                'label' => 'My Portfolio',
                'value' => 'https://janevandominiclarosa.online/',
                'url' => 'https://janevandominiclarosa.online/',
            ],
            [
                'label' => 'My Freelance Contra Profile',
                'value' => 'Contra Profile Link',
                'url' => 'https://contra.com/janevandominiclarosa?referralExperimentNid=SOCIAL_REFERRAL_PROGRAM&referrerUsername=janevandominiclarosa',
            ],
            [
                'label' => 'My LinkedIn Profile',
                'value' => 'LinkedIn Profile Link',
                'url' => 'https://www.linkedin.com/in/jan-evan-dominic-la-rosa-b3951128/',
            ],
        ];

        foreach ($contactLinks as $index => $link) {
            ContactLink::query()->updateOrCreate(
                ['label' => $link['label']],
                array_merge($link, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }

    private function seedMedia(): void
    {
        $mediaRoot = database_path('seeders/media');

        if (! File::isDirectory($mediaRoot)) {
            return;
        }

        $disk = Storage::disk('public');

        foreach (File::allFiles($mediaRoot) as $file) {
            $relativePath = str_replace('\\', '/', $file->getRelativePathname());

            if (! $disk->exists($relativePath)) {
                $stream = fopen($file->getPathname(), 'rb');

                if ($stream !== false) {
                    try {
                        $disk->writeStream($relativePath, $stream);
                    } finally {
                        fclose($stream);
                    }
                }
            }
        }
    }
}
