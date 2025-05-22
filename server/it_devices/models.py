from django.db import models
from listings.models import Category

CONDITION_CHOICES = [
    ('new', 'New'),
    ('used like new', 'Used Like New'),
    ('used', 'Used'),
]

class ITDevice(Category):

    type = models.CharField(max_length=20, blank=False, null=False)
    brand = models.CharField(max_length=50, blank=False, null=False)
    model = models.CharField(max_length=50, blank=False, null=False)
    condition = models.CharField(max_length=20, choices=CONDITION_CHOICES)

    def __str__(self):
        return f"{self.brand} {self.model}"

    class Meta:
        db_table = 'it_devices'
        verbose_name = 'IT Device'
        verbose_name_plural = 'IT Devices'


class Phone(ITDevice):
    storage_capacity = models.PositiveIntegerField(blank=False, null=False)
    ram = models.PositiveIntegerField(blank=False, null=False)
    network = models.CharField(max_length=10)
    dual_sim = models.BooleanField(blank=True, null=False)
    battery = models.IntegerField()

    def __str__(self):
        return f"Phone - {self.brand} {self.model}"

    class Meta:
        db_table = 'phones'
        verbose_name = 'Phone'
        verbose_name_plural = 'Phones'


class Computer(ITDevice):
    computer_type = models.CharField(max_length=50, blank=False, null=False)
    processor = models.CharField(max_length=50, blank=False, null=False)
    ram = models.PositiveIntegerField(blank=False, null=False)
    storage_capacity = models.PositiveIntegerField(blank=False, null=False)
    graphics_card = models.CharField(max_length=100, blank=True, null=True)
    screen_size = models.FloatField()

    def __str__(self):
        return f"Computer - {self.brand} {self.model}"

    class Meta:
        db_table = 'computers'
        verbose_name = 'Computer'
        verbose_name_plural = 'Computers'


class TV(ITDevice):
    screen_type = models.CharField(max_length=50, blank=True, null=True)
    screen_size = models.FloatField()
    resolution = models.CharField(max_length=50, blank=True, null=True)
    smart_tv = models.BooleanField()

    def __str__(self):
        return f"TV - {self.brand} {self.model}"

    class Meta:
        db_table = 'tv'
        verbose_name = 'Television'
        verbose_name_plural = 'Televisions'

