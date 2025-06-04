from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone
from config.utils import unique_file_path

# Create your models here.
class CustomUser(AbstractUser):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('user', 'User')
    ]
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('suspended', 'Suspended'),
        ('deleted', 'Deleted'),
    ]

    upload_folder = 'profile_photos'

    email = models.EmailField(unique = True)
    phone_number = models.CharField(max_length=15, blank=False, null= False)
    birth_date = models.DateField(null=False, blank=False)
    address = models.CharField(max_length=255, blank=False, null=False)
    city = models.CharField(max_length=50, blank= False, null=False)
    country = models.CharField(max_length=50, blank= False, null=False)
    role = models.CharField(max_length=15, choices=ROLE_CHOICES, default='user')
    account_status = models.CharField(max_length=15, choices=STATUS_CHOICES, default='active')
    registration_date = models.DateTimeField(default=timezone.now)
    profile_photo = models.ImageField(upload_to=unique_file_path, blank=True, null=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'first_name', 'last_name']

    def __str__(self):
        return f"{self.first_name} {self.last_name} {self.email}"
    
    class Meta:
        db_table = 'users'
        verbose_name = ('User')
        verbose_name_plural = ('Users')