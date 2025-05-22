from django.db import models
from listings.models import Category

STANDING_CHOICES = [
    ('affordable','Affordable'),
    ('mid-range','Mid-range'),
    ('high-end','High-end'),
]

# RealEstate Model
class RealEstate(Category):
    realestate_type = models.CharField(max_length=35, blank=False, null=False)
    delivery = models.CharField(max_length=50, default='immediate')
    property_age = models.CharField(max_length=50, blank=True, null=True)
    elevator = models.BooleanField(blank=False, null=False)
    area = models.DecimalField(max_digits=8, decimal_places=2, blank=False, null=False)
    living_area = models.DecimalField(max_digits=6, decimal_places=2, blank=True, null=True)
    rooms = models.PositiveIntegerField(blank=False, null=False) 
    bath_rooms = models.PositiveIntegerField(blank=False, null=False) 
    living_rooms = models.PositiveIntegerField(blank=False, null=False)
    balconies = models.PositiveIntegerField(blank=False, null=False)
    parking = models.BooleanField(blank=False, null=False)

    def __str__(self):
        return f"{self.type} - {self.area}m² - {self.rooms} rooms"

    class Meta:
        db_table = 'real_estates'
        verbose_name = 'Real Estate'
        verbose_name_plural = 'Real Estates'

# Apartement Model
class Apartment(RealEstate):
    
    floor = models.IntegerField(blank= False, null=False)
    condo_fees = models.IntegerField(blank=True, null=True)
    standing = models.CharField(max_length=15, blank=False, null=False, choices=STANDING_CHOICES)

    def __str__(self):
        return super().__str__()

    class Meta:
        db_table = 'apartments'
        verbose_name = 'Apartment'
        verbose_name_plural = 'Apartments'

# Studio Model
class Studio(RealEstate):
    kitchenette = models.BooleanField(blank=False, null=False)
    floor = models.IntegerField(blank= False, null=False)
    condo_fees = models.IntegerField(blank=True, null=True)
    standing = models.CharField(max_length=15, blank=False, null=False, choices=STANDING_CHOICES)

    def __str__(self):
        return super().__str__()

    class Meta:
        db_table = 'studios'
        verbose_name = 'Studio'
        verbose_name_plural = 'Studios'

class House(RealEstate):
    garage = models.BooleanField(blank=False, null=False)
    land_area = models.DecimalField(max_digits=8, decimal_places=2, blank=False, null=False)
    floors = models.PositiveIntegerField(blank=False, null=False)

    def __str__(self):
        return super().__str__()

    class Meta:
        db_table = 'houses'
        verbose_name = 'House'
        verbose_name_plural = 'Houses'

class Villa(RealEstate):
    swimming_pool = models.BooleanField(blank=False, null=False)
    garden = models.BooleanField(default=True)
    floors = models.PositiveIntegerField(blank=False, null=False)
    land_area = models.DecimalField(max_digits=8, decimal_places=2, blank=False, null=False)
    
    def __str__(self):
        return super().__str__()
    
    class Meta:
        db_table = 'villas'
        verbose_name = 'Villa'
        verbose_name_plural = 'Villas'
