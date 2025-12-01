@echo off
echo Starting deployment...

echo Stopping existing containers...
docker-compose down

echo Cleaning up...
docker-compose rm -f

echo Building and starting containers...
docker-compose up -d --build

echo Waiting for services to start...
timeout /t 10 /nobreak >nul

echo Checking service status...
docker-compose ps

echo.
echo Deployment complete!
echo.
echo Access the application:
echo   Frontend: http://localhost
echo   Backend API: http://localhost:8080/api/v1
echo   Swagger: http://localhost:8080/swagger-ui.html
echo.
echo View logs: docker-compose logs -f

pause













