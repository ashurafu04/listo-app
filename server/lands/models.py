from django.db import models
from listings.models import Category

# Land Model
class Land(Category):
    LAND_CHOICES = [
        ('agricultural', 'Agricultural'),
        ('residential', 'Residential'),
        ('commercial', 'Commercial'),
        ('industrial', 'Industrial')
    ]
    area = models.DecimalField(max_digits=9, decimal_places=2, blank=False, null=False)
    land_type = models.CharField(choices=LAND_CHOICES, max_length=15, blank=False, null=False)

    def __str__(self):
        return f"{self.land_type} - {self.area}m²"

    class Meta:
        db_table = 'lands'
        verbose_name = 'Land'
        verbose_name_plural = 'Lands'
