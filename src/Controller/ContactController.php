<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class ContactController extends AbstractController
{
    #[Route('/contactanos', name: 'app_contact', methods: ['GET', 'POST'])]
    public function index(Request $request): Response
    {
        $submitted = false;
        $errors = [];
        $formData = [
            'name' => '',
            'email' => '',
            'phone' => '',
            'subject' => 'pedido',
            'message' => '',
        ];

        if ($request->isMethod('POST')) {
            $formData['name'] = trim((string) $request->request->get('name', ''));
            $formData['email'] = trim((string) $request->request->get('email', ''));
            $formData['phone'] = trim((string) $request->request->get('phone', ''));
            $formData['subject'] = trim((string) $request->request->get('subject', 'pedido'));
            $formData['message'] = trim((string) $request->request->get('message', ''));

            if ('' === $formData['name']) {
                $errors['name'] = true;
            }
            if (!filter_var($formData['email'], FILTER_VALIDATE_EMAIL)) {
                $errors['email'] = true;
            }
            if ('' === $formData['message']) {
                $errors['message'] = true;
            }

            if ([] === $errors) {
                $submitted = true;
                $formData = [
                    'name' => '',
                    'email' => '',
                    'phone' => '',
                    'subject' => 'pedido',
                    'message' => '',
                ];
            }
        }

        return $this->render('contact/index.html.twig', [
            'submitted' => $submitted,
            'errors' => $errors,
            'formData' => $formData,
        ]);
    }
}
