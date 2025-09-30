# Dockerfile
FROM python:3.10-slim

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /app

# Installer les dépendances système
RUN apt-get update \
 && apt-get install -y build-essential libpq-dev --no-install-recommends \
 && rm -rf /var/lib/apt/lists/*

# Copier requirements et installer Python packages
COPY requirements.txt .
RUN pip install --upgrade pip \
 && pip install -r requirements.txt

# Copier le code
COPY . .

# Exposer le port et lancer gunicorn
EXPOSE 8000
CMD ["gunicorn", "parc_auto_backend.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3"]
