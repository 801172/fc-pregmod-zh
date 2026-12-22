@echo off
chcp 65001 >nul
cd /d "%~dp0.."
setlocal enabledelayedexpansion

echo ============================================================
echo  收尾：代词规范化 -> L0/天使禁血清洗 -> 校验 -> 合并
echo        -> 同步 -> 重编+门禁 -> 定论表 -> 回归 -> 打包 -> 台账
echo ============================================================

echo [1] 代词 / 占位符规范化
python tools\mod_text_fix_pronouns.py
python tools\mod_text_fix_pronouns.py

echo [2] L0 与天使禁血槽的血腥词清洗
python tools\mod_text_sanitize_l0.py

echo [3] 槽位校验（合并视图）
python tools\text_slot_check.py
if errorlevel 1 (
    echo  ！！ 仍有不合格条目 —— 不合并、不编译 ！！
    goto :endfail
)

echo [4] 合并进 textData.js
python tools\text_slot_merge.py --write --allow-partial

echo [5] mod 同步进源码
python tools\sync_mod_to_source.py
if errorlevel 1 goto :endfail

echo [6] 重编 + 门禁（RED 必须 362）
call tools\build_with_gate.bat

echo [7] 门禁定论总表
python tools\gate_master.py

echo [8] 发布前回归
python tools\release_check.py
if errorlevel 1 (
    echo  ！！ 回归 FAIL —— 不打包，把 tools\release-check.md 发给我 ！！
    goto :endfail
)

echo [9] 打包
python tools\make_release.py

echo [10] 台账
python tools\ledger_stats.py
echo ============================================================
echo  收尾完成
goto :done

:endfail
echo 打包已跳过（见上面的停止原因）。

:done
pause
endlocal
