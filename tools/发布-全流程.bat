@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo ================================================
echo  发布前全流程（今晚宏重写跑完后再执行这个）
echo ================================================
echo.
echo [1/4] 重新编译 + 门禁
call tools\build_with_gate.bat
echo.
echo [2/4] 门禁定论总表（362 条逐条定论）
python tools\gate_master.py
echo.
echo [3/4] 发布前回归检查（产物/语法/门禁/状态字段/宏队列/体积）
python tools\release_check.py
echo     ^(检查报告：tools\release-check.md；出现 FAIL 就别发^)
echo.
echo [4/4] 打包（不 commit、不 push）
python tools\make_release.py
echo.
pause
