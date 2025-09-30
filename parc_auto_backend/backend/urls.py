# parc_auto_backend/urls.py
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import BrandViewSet, CarModelViewSet, CarViewSet,UserViewSet

router = DefaultRouter()
router.register('brands', BrandViewSet, basename='brand')
router.register('models', CarModelViewSet, basename='carmodel')
router.register('cars', CarViewSet, basename='car')

router.register(r'users', UserViewSet, basename='user')


urlpatterns = router.urls


urlpatterns = [
    path('api/', include(router.urls)),
]
