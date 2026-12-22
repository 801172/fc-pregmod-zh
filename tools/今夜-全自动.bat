@echo off
chcp 65001 >nul
cd /d "%~dp0.."
setlocal enabledelayedexpansion
echo ================================================================
echo  今夜全自动：尾单修复 → 宏重写 → 重编 → 定论表 → 回归 → 打包
echo  全程本地模型，零云端额度；不 commit、不 push
echo ================================================================
echo.

echo [1/9] 字面量索引校验（做 mod / 手改源码会让回填错位，先确认）
python tools\literal_index_snapshot.py verify
if errorlevel 1 (
    echo.
    echo  ！！ 队列文件字面量已变动，回填会打到错的字符串 —— 已停止 ！！
    echo  处理办法：删掉 translation\macro_queue.jsonl 后重跑 macro_rewrite.py build
    goto :endfail
)
echo.

echo [2/9] 状态字段尾单（低样本字段按上游位置还原）
python tools\fix_state_values_tail.py --apply
echo.

echo [3/9] 宏重写第一轮（本地模型，上限 300）
python tools\macro_rewrite.py run --limit 300
echo.

echo [4/9] 宏重写第二轮（自动重试上一轮 reject 的条目）
python tools\macro_rewrite.py run --limit 300
echo.

echo [5/9] 回填（逐文件 node --check，失败自动回滚）
python tools\macro_rewrite.py apply
python tools\macro_rewrite.py stat
echo.

echo [6/9] 重新编译 + 门禁
call tools\build_with_gate.bat
echo.

echo [7/9] 门禁定论总表
python tools\gate_master.py
echo.

echo [8/9] 发布前回归检查
python tools\release_check.py
if errorlevel 1 (
    echo.
    echo  ！！ 回归检查出现 FAIL —— 已停止打包，请把 tools\release-check.md 发给我 ！！
    goto :endfail
)
echo.

echo [9/9] 打包
python tools\make_release.py
echo.
echo ================================================================
echo  完成：dist\fc-zh-*.zip 已生成，tools\release-check.md 全 PASS
echo  明天只需做 5 分钟游戏内冒烟（新档 / 职业癖好 / 脚链图层 / AI prompt / 旧档载入）
echo ================================================================
goto :done

:endfail
echo 打包已跳过。

:done
pause
endlocal
