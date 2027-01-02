<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final class SitemapController extends AbstractController
{
    #[Route('/sitemap.xml', name: 'app_sitemap', defaults: ['_format' => 'xml'])]
    public function index(): Response
    {
        $urls = [
            ['loc' => $this->generateUrl('app_home', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'weekly', 'priority' => '1.0'],
            ['loc' => $this->generateUrl('app_about', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['loc' => $this->generateUrl('app_products', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => $this->generateUrl('app_process', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['loc' => $this->generateUrl('app_contact', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['loc' => $this->generateUrl('app_legal_privacy', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => $this->generateUrl('app_legal_notice', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => $this->generateUrl('app_legal_terms', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => $this->generateUrl('app_legal_cookies', [], UrlGeneratorInterface::ABSOLUTE_URL), 'changefreq' => 'yearly', 'priority' => '0.3'],
        ];

        $response = $this->render('sitemap.xml.twig', ['urls' => $urls]);
        $response->headers->set('Content-Type', 'application/xml; charset=utf-8');

        return $response;
    }
}
