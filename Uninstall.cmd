@echo off
setlocal EnableExtensions DisableDelayedExpansion
call "%~dp0Install.cmd" "%~1" remove "%~2"
exit /b %ERRORLEVEL%
