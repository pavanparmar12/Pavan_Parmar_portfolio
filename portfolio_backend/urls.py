from django.contrib import admin
from django.urls import path, re_path

from contact import views


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/contact/", views.submit_contact, name="submit_contact"),
    path("", views.home_page, name="home"),
    path("about.html", views.about_page, name="about"),
    path("projects.html", views.projects_page, name="projects"),
    path("contact.html", views.contact_page, name="contact"),
    re_path(
        r"^(?P<asset_path>(?:css|js|images|resume)/[\w./-]+)$",
        views.portfolio_asset,
        name="portfolio_asset",
    ),
]
