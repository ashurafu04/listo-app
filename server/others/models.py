from django.db import models
from listings.models import Category

CONDITION_CHOICES = [
    ('new', 'New'),
    ('used like new', 'Used Like New'),
    ('used', 'Used'),
]

class Others(Category): 
    type = models.CharField(max_length=50, blank=False, null=False) 
    brand = models.CharField(max_length=50)
    condition = models.CharField(max_length=20, choices=CONDITION_CHOICES, blank=False, null=False)  

    def __str__(self):
        return f"{self.type} - {self.brand}"
    
    class Meta:
        db_table = 'others'
        verbose_name = 'Other'
        verbose_name_plural = 'Others'

class Furniture(Others):
    material = models.CharField(max_length=50, blank=True, null=True, help_text="e.g., wood, metal")
    dimensions = models.CharField(max_length=50, blank=True, null=True, help_text="Height x Width x Depth")
    furniture_type = models.CharField(max_length=50, blank=False, null=False, help_text="e.g., chair, desk")

    def __str__(self):
        return f"Furniture: {self.furniture_type} - {self.material}"

    class Meta:
        db_table = 'furniture'
        verbose_name = 'Furniture'
        verbose_name_plural = 'Furniture'


class Clothing(Others):
    clothing_type = models.CharField(max_length=50, blank=False, null=False)
    material = models.CharField(max_length=50, blank=True, null=True)
    size = models.CharField(max_length=20, blank=False, null=False)
    color = models.CharField(max_length=50, blank=True, null=True)
    gender = models.CharField(max_length=20, blank=True, null=True) 

    def __str__(self):
        return f"Clothing: {self.clothing_type} - Size {self.size}"
    
    class Meta:
        db_table = 'clothing'
        verbose_name = 'Clothing'
        verbose_name_plural = 'Clothing'