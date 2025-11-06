from django.urls import path
from . import views

urlpatterns = [
    path('cedula/<str:numero>/', views.buscar_cedula, name='buscar_cedula'),
]
