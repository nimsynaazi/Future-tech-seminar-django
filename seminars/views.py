from django.shortcuts import render,redirect
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from .models import StudentProfile, Seminar

def home_view(request):
    return render(request, 'home.html')
 
 
def register_view(request):
    if request.method == 'POST':
        name = request.POST['studentName']
        email = request.POST['studentEmail']
        password = request.POST['password']
        college = request.POST['collegeName']
        course = request.POST['course']
 
        if User.objects.filter(username=email).exists():
            return render(request, 'home.html', {'error': 'An account with this email already exists'})
 
        user = User.objects.create_user(username=email, email=email, password=password, first_name=name)
        StudentProfile.objects.create(user=user, college=college, course=course)
 
        login(request, user)
        return redirect('dashboard')
    return render(request, 'register.html')
 
 
def login_view(request):
    if request.method == 'POST':
        email = request.POST['email']
        password = request.POST['password']
        user = authenticate(request, username=email, password=password)
        if user is not None:
            login(request, user)
            return redirect('dashboard')
        else:
            return render(request, 'login.html', {'error': 'Invalid email or password'})
    return render(request, 'login.html')
 
 
def logout_view(request):
    logout(request)
    return redirect('login')
 
 
@login_required
def create_seminar(request):
    if request.method == 'POST':
        Seminar.objects.create(
            student=request.user,
            heading=request.POST['heading'],
            content=request.POST['content'],
            image=request.FILES['image']
        )
        return redirect('dashboard')
    return render(request, 'create_seminar.html')
 
 
@login_required
def dashboard(request):
    seminars = Seminar.objects.all().order_by('-created_at')
    return render(request, 'dashboard.html', {'seminars': seminars})
