from django.urls import path
from .views import home_view

urlpatterns = [
    path('api/it-devices-count/', home_view, name='it_devices_count'),
]