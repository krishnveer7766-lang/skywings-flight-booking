@echo off
echo Starting Flight Booking Backend...

REM Set Java and Maven paths automatically
set JAVA_HOME=C:\Program Files\Android\Android Studio\jbr
set PATH=%JAVA_HOME%\bin;C:\Users\Krishna\AppData\Local\apache-maven-3.9.6\bin;%PATH%

REM Run the application
java -jar target\flight-booking-backend-1.0.0.jar
pause
