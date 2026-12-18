FROM python:3.11-slim
WORKDIR /app
COPY index.html .
COPY docker/app.py docker/app.py
RUN useradd --system --create-home dashboard
USER dashboard
EXPOSE 8000
CMD ["python", "docker/app.py"]
