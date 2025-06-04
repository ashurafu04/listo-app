import uuid
import os

def unique_file_path(instance, filename):
    # Récupère l'attribut 'upload_folder' de l'instance si défini, sinon utilise 'default_folder' comme dossier par défaut
    folder = getattr(instance, 'upload_folder', 'default_folder')
    ext = filename.split('.')[-1]  # Get the file extension from the original filename
    unique_filename = f"{uuid.uuid4()}.{ext}" # Generate a unique filename using UUID, keep original extension
    return os.path.join(folder, unique_filename) # Combine folder and unique filename to get full file path
