from django.urls import path
from .views import CreateListingView, PhotoUploadView

urlpatterns = [
    path('api/listings/', CreateListingView.as_view(), name='create_listing'),
    path('api/photos/', PhotoUploadView.as_view(), name='photo_upload'),
]
