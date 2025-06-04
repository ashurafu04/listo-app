# utils.py dans l'app it_devices
from it_devices.models import ITDevice

def count_it_devices():
    """
    Retourne le nombre total d'objets ITDevice enregistrés dans la base de données.
    """
    return ITDevice.objects.count()
