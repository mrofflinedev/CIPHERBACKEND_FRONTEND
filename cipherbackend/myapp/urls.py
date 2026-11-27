from django.urls import path

from . import views

urlpatterns = [
    path('students/', views.student_list, name='student-list'),
    path('contact/', views.contact_message, name='contact-message'),
]
