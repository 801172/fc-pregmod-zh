@echo off
chcp 65001 >nul
setlocal
set "ROOT=%~dp0.."
set "PY=C:\Users\疾驰往泰拉还有9小时\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe"
cd /d "%ROOT%\source"
call simple-compiler.bat --no-wait
if errorlevel 1 exit /b 1
"%PY%" "%ROOT%\tools\gate_check.py"
if errorlevel 1 (
  echo [GATE] RED items found, see tools\gate_report.txt
  exit /b 1
)
echo [GATE] clean
exit /b 0
