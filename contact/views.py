from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_POST
from django.views.static import serve

from contact.forms import ContactMessageForm


@ensure_csrf_cookie
def home_page(request):
    return render(request, "index.html")


def about_page(request):
    return render(request, "about.html")


def projects_page(request):
    return render(request, "projects.html")


@ensure_csrf_cookie
def contact_page(request):
    return render(request, "contact.html")


def portfolio_asset(request, asset_path):
    return serve(request, asset_path, document_root=settings.BASE_DIR)


@require_POST
def submit_contact(request):
    form = ContactMessageForm(request.POST)
    if not form.is_valid():
        errors = {
            field: [error["message"] for error in field_errors]
            for field, field_errors in form.errors.get_json_data().items()
        }
        return JsonResponse({"errors": errors}, status=400)

    form.save()
    return JsonResponse(
        {"message": "Thanks! Your message has been saved successfully."},
        status=201,
    )
