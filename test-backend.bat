@echo off
echo Testing Backend Connection...
echo.
curl http://localhost:8080/api/traffic-lights
echo.
echo.
echo If you see JSON data above, backend is running!
echo If you see error, start backend with: mvn spring-boot:run
pause
