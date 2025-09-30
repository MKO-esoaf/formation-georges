from django.contrib import admin
from .models import Car
# Register your models here.

class carAdmin(admin.ModelAdmin):
    list_display = ('brand','model','year','price')
    search_fields = ('year','brand','model')
    list_filter = ('brannd','model','year')