# parc_auto_backend/models.py
from uuid import uuid4
from django.db import models

class Brand(models.Model):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        ordering = ['name']
        verbose_name = "marque"
        verbose_name_plural = "marques"

    def __str__(self):
        return self.name


class CarModel(models.Model):
    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, related_name='models')
    name = models.CharField(max_length=100)

    class Meta:
        unique_together = [('brand', 'name')]
        ordering = ['brand__name', 'name']
        verbose_name = "modèle"
        verbose_name_plural = "modèles"

    def __str__(self):
        return f"{self.brand.name} – {self.name}"


class Car(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid4, editable=False)
    brand = models.ForeignKey(Brand, on_delete=models.PROTECT, related_name='cars')
    model = models.ForeignKey(CarModel, on_delete=models.PROTECT, related_name='cars')
    year = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    available = models.BooleanField(default=True)

    class Meta:
        ordering = ['-year', 'brand__name', 'model__name']
        get_latest_by = 'year'
        db_table = 'car'
        verbose_name = "voiture"
        verbose_name_plural = "voitures"

    def __str__(self):
        return (
            f"Marque: {self.brand.name} – Modèle: {self.model.name} – "
            f"Année: {self.year} – Prix: {self.price}€"
        )
