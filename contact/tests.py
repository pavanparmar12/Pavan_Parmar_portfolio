from django.test import Client, TestCase

from contact.models import ContactMessage


class ContactSubmissionTests(TestCase):
    def setUp(self):
        self.payload = {
            "name": "Alex Example",
            "email": "alex@example.com",
            "subject": "Developer opportunity",
            "message": "I would like to discuss a role with you.",
        }

    def test_valid_submission_is_saved(self):
        response = self.client.post("/api/contact/", self.payload)

        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(
            ContactMessage.objects.get().email,
            "alex@example.com",
        )

    def test_invalid_submission_is_not_saved(self):
        self.payload["email"] = "not-an-email"

        response = self.client.post("/api/contact/", self.payload)

        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)
        self.assertIn("errors", response.json())

    def test_submission_requires_csrf_token(self):
        client = Client(enforce_csrf_checks=True)

        response = client.post("/api/contact/", self.payload)

        self.assertEqual(response.status_code, 403)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_contact_page_csrf_token_allows_submission(self):
        client = Client(enforce_csrf_checks=True)
        page_response = client.get("/contact.html")
        csrf_token = client.cookies["csrftoken"].value
        response = client.post(
            "/api/contact/",
            self.payload,
            HTTP_X_CSRFTOKEN=csrf_token,
        )

        self.assertEqual(page_response.status_code, 200)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)
