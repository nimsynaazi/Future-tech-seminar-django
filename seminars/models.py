from django.db import models
from django.contrib.auth.models import User

class Seminar(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='seminars')
    heading = models.CharField(max_length=200)          
    content = models.TextField()                        
    image = models.ImageField(upload_to='seminar_images/')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.heading


class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    college = models.CharField(max_length=200)
    course = models.CharField(max_length=100)

    def __str__(self):
        return self.user.username