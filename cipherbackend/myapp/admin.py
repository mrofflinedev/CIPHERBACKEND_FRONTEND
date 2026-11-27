from django.contrib import admin
from .models import ContactMessage, Student

admin.site.register(Student)
admin.site.register(ContactMessage)