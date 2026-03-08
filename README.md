# Task Manager Web App

Full-stack task manager built with Django REST Framework and React.

## Backend Setup

cd backend
python -m venv venv
venv\Scripts\activate (Windows)

pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver

Backend API:
http://127.0.0.1:8000/tasks/

## Frontend Setup

cd frontend
npm install
npm start

Frontend:
http://localhost:3000

## API Endpoints

GET /tasks/
POST /tasks/
GET /tasks/{id}/
PUT /tasks/{id}/
PATCH /tasks/{id}/
DELETE /tasks/{id}/
