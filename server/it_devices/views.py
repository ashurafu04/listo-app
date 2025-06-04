# views.py

from django.http import JsonResponse
from .utils import count_it_devices

def home_view(request):
    total_devices = count_it_devices()
    return JsonResponse({'title': 'Computer Equipment', 'totalDevices': total_devices, 'bgColor': '#e0f2fe'})

'''
    {
      icon: <Laptop color="#3b82f6" size={32} />,
      ,
    },


'''
