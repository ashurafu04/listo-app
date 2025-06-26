from django.db import models
from django.utils import timezone
from users.models import CustomUser
from config.utils import unique_file_path

# Categorie Model
class Category(models.Model):
    name = models.CharField(max_length=50, unique=True)
    def __str__(self):
        return self.name
    class Meta:
        db_table = 'categories'
        verbose_name = ('Category')
        verbose_name_plural = ('Categories')

# Listing Model
class Listing(models.Model):

    STATUS_CHOICES = [
        ('active', 'Active'), 
        ('deactivated', 'Deactivated'),
        ('deleted', 'Deleted')
    ]

    MODE_CHOICES = [
        ('rent', 'For rent'),
        ('sell', 'For sale')
    ]

    title = models.CharField(max_length=200, blank=False, null=False)
    description = models.TextField(blank=True, null=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    city = models.CharField(max_length=55, blank=False, null=False)
    status = models.CharField(max_length=15, choices=STATUS_CHOICES, default='active')
    mode = models.CharField(max_length=10, choices=MODE_CHOICES, default='sell')
    publication_date = models.DateTimeField(default=timezone.now)

    # Django adds '_id' suffix in the actual database column
    user = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE,
        related_name='listings'
    )

    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
    )

    def __str__(self):
        return f"{self.title} {self.city} {self.mode}"
    
    class Meta:
        db_table = 'listings'
        verbose_name = ('Listing')
        verbose_name_plural = ('Listings')
        ordering = ['-publication_date']


# Favorites Model 
class Favorite(models.Model):
    user = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE
    )
    listing = models.ForeignKey(
        Listing,
        on_delete=models.CASCADE
    )

    class Meta:
        db_table = 'Favorites'
        # Uniqueness constraint: the same user cannot add the same ad to favorites more than once.
        unique_together = ('user', 'listing') # les id(s) de la class courant
        verbose_name = 'Favorite'
        verbose_name_plural = 'Favorites'

# Photo Model
class Photo(models.Model):
    upload_folder = 'listing_photos'
    image = models.ImageField(upload_to=unique_file_path, blank=True, null=True)
    listing = models.ForeignKey(
        Listing,
        on_delete=models.CASCADE,
        related_name='photos'
    )
    class Meta:
        db_table = 'listing_photos'
        verbose_name = ('Listing Photo')
        verbose_name_plural = ('Listing Photos')