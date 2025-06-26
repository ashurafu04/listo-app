from django.urls import path
from .views import CreateListingView

urlpatterns = [
    path('api/listings/', CreateListingView.as_view(), name='create_listing'),
]
