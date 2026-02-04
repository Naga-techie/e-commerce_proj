from django.db.models import F
from .models import APIMethodUsage

class APIMethodUsageMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        # We only care about API requests
        if request.path.startswith('/api/'):
            method = request.method.upper()
            if method in ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']:
                # Increment the count for the method
                # Using get_or_create to ensure the record exists
                usage, created = APIMethodUsage.objects.get_or_create(method=method)
                APIMethodUsage.objects.filter(method=method).update(count=F('count') + 1)

        response = self.get_response(request)
        return response
