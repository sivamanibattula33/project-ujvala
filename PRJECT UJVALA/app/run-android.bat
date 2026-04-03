@echo off
echo Setting up Java environment...
set JAVA_HOME=C:\Program Files\Android\Android Studio\jbr
set PATH=%PATH%;C:\Program Files\Android\Android Studio\jbr\bin;C:\Platform-Tools
echo Java home set to: %JAVA_HOME%
echo Running mobile app...
npm run cap:run:android
pause
