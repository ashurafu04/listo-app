# urls.py
from django.urls import path
from .views import signup, LoginView

urlpatterns = [
    path('api/signup/', signup, name='signup'),
    path('api/login/', LoginView.as_view(), name='login'),  # Transforme la classe en fonction vue
]
