@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo ================================================
echo  宏缺失逐句重写（本地 Ollama，零云端额度）
echo  队列 262 条：$He/$his/$him/$he/$His/$himself
echo ================================================
python tools\macro_rewrite.py stat
echo.
echo [1/3] 跑本地模型（默认上限 300 条，可断点续跑）
python tools\macro_rewrite.py run --limit 300
echo.
echo [2/3] 回填（逐文件 node --check，失败自动回滚）
python tools\macro_rewrite.py apply
echo.
echo [3/3] 进度
python tools\macro_rewrite.py stat
echo.
echo 如需重新编译产物：tools\build_with_gate.bat
pause
