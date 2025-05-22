from django.db import models
from listings.models import Category

TRANSMISSION_CHOICES = [
    ('automatic', 'Automatic'),
    ('manual', 'Manual'),
    ('semi-automatic', 'Semi-Automatic'),
]

CONDITION_CHOICES = [
    ('new', 'New'),
    ('used like new', 'Used Like New'),
    ('used', 'Used'),
]

# Vehicule Model
class Vehicle(Category):
    vehicles_type = models.CharField(max_length=35, blank=False, null=False)
    brand = models.CharField(max_length=55, blank=False, null=False)
    model = models.CharField(max_length=50, blank=False, null=False)
    mileage = models.PositiveIntegerField(blank=False, null=False)
    year = models.PositiveIntegerField(blank=False, null=False)
    fuel = models.CharField(max_length=25, blank=False, null=False)
    transmission = models.CharField(max_length=20, choices=TRANSMISSION_CHOICES, blank=False, null=False)
    color = models.CharField(max_length=30, blank=True, null=True)
    condition = models.CharField(max_length=20, choices=CONDITION_CHOICES, blank=False, null=False)

    def __str__(self):
        return f"{self.brand} {self.model} - {self.type} ({self.condition})"

    class Meta:
        db_table = 'vehicles'
        verbose_name = 'Vehicle'
        verbose_name_plural = 'Vehicles'


BUS_TYPE_CHOICES = [
    ('minibus', 'Minibus'),
    ('city_bus', 'City Bus'),
    ('coach', 'Coach'),
    ('double_decker', 'Double Decker'),
    ('school_bus', 'School Bus'),
]
# Bus Model
class Bus(Vehicle):
    bus_type = models.CharField(max_length=30, choices=BUS_TYPE_CHOICES)
    seats = models.PositiveIntegerField(blank=False, null=False)

    def __str__(self):
        return f"{self.bus_type} - {self.seats} seats"

    class Meta:
        db_table = 'buses'
        verbose_name = 'Bus'
        verbose_name_plural = 'Buses'


TRUCK_TYPE_CHOICES = [
    ('pickup', 'Pickup'),
    ('semi', 'Semi-trailer'),
    ('flatbed', 'Flatbed'),
    ('box', 'Box Truck'),
    ('tanker', 'Tanker'),
]
# Truck Model
class Truck(Vehicle):
    truck_type = models.CharField(max_length=50, choices=TRUCK_TYPE_CHOICES)
    axle_count = models.PositiveIntegerField()  # nombre d’essieux
    payload_capacity = models.DecimalField(max_digits=7, decimal_places=2)  # charge utile in tons or kg

    def __str__(self):
        return f"Truck: {self.brand} {self.model} ({self.year}) - {self.truck_type}"
    
    class Meta:
        db_table = 'trucks'
        verbose_name = 'Truck'
        verbose_name_plural = 'Trucks'


MOTO_TYPE_CHOICES = [
    ('sport', 'Sport'),
    ('cruiser', 'Cruiser'),
    ('touring', 'Touring'),
    ('off_road', 'Off-Road'),
    ('scooter', 'Scooter'),
]
# Motorcycle class
class Motorcycle(Vehicle):
    moto_type = models.CharField(max_length=30, choices=MOTO_TYPE_CHOICES, blank=True, null=True)
    cc = models.PositiveIntegerField(blank=False, null=False)

    def _str_(self):
        return f"Motorcycle: {self.brand} {self.model} ({self.year}) - {self.cc}cc"

    class Meta:
        db_table = 'motorcycles'
        verbose_name = 'Motorcycle'
        verbose_name_plural = 'Motorcycles'


CAR_BODY_CHOICES = [
    ('suv', 'SUV'),
    ('crossover', 'Crossover'),
    ('sedan', 'Sedan'),
    ('hatchback', 'Hatchback'),
    ('coupe', 'Coupe'),
    ('convertible', 'Convertible'),
    ('wagon', 'Wagon'),
    ('pickup', 'Pickup'),
    ('van', 'Van'),
]
# Car Model
class Car(Vehicle):
    horsepower = models.PositiveIntegerField(blank=False, null=False)
    body_type = models.CharField(max_length=30, choices=CAR_BODY_CHOICES, blank=True, null=True)
    doors = models.PositiveIntegerField(blank=True, null=True)
    
    def _str_(self):
        return f"Car: {self.brand} {self.model} ({self.year}) - {self.horsepower}hp"

    class Meta:
        db_table = 'cars'
        verbose_name = 'Car'
        verbose_name_plural = 'Cars'
