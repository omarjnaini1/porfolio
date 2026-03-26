from django.contrib import admin
from django.urls import path, include, re_path
from django.views.generic import TemplateView
from django.conf import settings
from django.http import HttpResponse
import os


def serve_react_asset(request, path):
    """Serve React build assets (JS, CSS, images)."""
    frontend_dist = settings.FRONTEND_DIR
    file_path = frontend_dist / path
    
    if file_path.exists() and file_path.is_file():
        content_types = {
            '.js': 'application/javascript',
            '.css': 'text/css',
            '.svg': 'image/svg+xml',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.ico': 'image/x-icon',
            '.json': 'application/json',
            '.woff': 'font/woff',
            '.woff2': 'font/woff2',
            '.ttf': 'font/ttf',
        }
        ext = file_path.suffix.lower()
        content_type = content_types.get(ext, 'application/octet-stream')
        
        with open(file_path, 'rb') as f:
            return HttpResponse(f.read(), content_type=content_type)
    
    return HttpResponse(status=404)


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    # Serve React build assets
    re_path(r'^assets/(?P<path>.*)$', serve_react_asset),
    re_path(r'^(?P<path>vite\.svg)$', serve_react_asset),
    # Catch-all: serve React index.html for all other routes
    re_path(r'^(?!admin|api).*$', TemplateView.as_view(template_name='index.html')),
]
