@echo off
chcp 65001 >nul
cd /d "%~dp0.."
setlocal enabledelayedexpansion

REM ============================================================
REM  今夜全自动 v2 —— 汉化宏重写 + 宗教 mod 文本 + 同步 + 重编 + 打包
REM  全程本地，零云端；不 commit、不 push
REM  本地模型默认：http://127.0.0.1:8080/v1/chat/completions
REM ============================================================
set MOD_ENDPOINT=http://127.0.0.1:8080/v1/chat/completions
set MOD_MODEL=local-model
set MOD_CHUNK=20

echo ================================================================
echo  今夜全自动 v2
echo  1 索引校验  2 尾单  3-4 宏重写  5 回填  6 mod文本
echo  7 文本校验  8 同步模块  9 重编+门禁  10 定论表  11 回归  12 打包  13 台账
echo ================================================================
echo.

echo [1/12] 字面量索引校验
python tools\literal_index_snapshot.py verify
if errorlevel 1 (
    echo  ！！ 队列字面量已变动 —— 停止 ！！
    goto :endfail
)
echo.

echo [2/12] 状态字段尾单
python tools\fix_state_values_tail.py --apply
echo.

echo [3/12] 宏重写第一轮
python tools\macro_rewrite.py run --limit 300
echo.

echo [4/12] 宏重写第二轮（重试 reject）
python tools\macro_rewrite.py run --limit 300
echo.

echo [5/12] 回填 + 统计
python tools\macro_rewrite.py apply
python tools\macro_rewrite.py stat
echo.

echo [6/12] 宗教 mod 文本（本地模型，四批 521 槽）
python tools\mod_text_run.py --ping
if errorlevel 1 (
    echo  ！ 本地模型未启动（%MOD_ENDPOINT%），本步跳过
    goto :skipmod
)
python tools\mod_text_run.py --all --chunk %MOD_CHUNK% --endpoint %MOD_ENDPOINT% --model %MOD_MODEL% --merge
:skipmod
echo.

echo [7/12] 文本槽校验
python tools\text_slot_check.py
echo.

echo [8/12] mod 组件同步进源码
python tools\sync_mod_to_source.py
if errorlevel 1 (
    echo  ！！ 同步失败（语法不过），停止编译 ！！
    goto :endfail
)
echo.

echo [9/12] 重新编译 + 门禁
call tools\build_with_gate.bat
echo.

echo [10/12] 门禁定论总表
python tools\gate_master.py
echo.

echo [11/12] 发布前回归
python tools\release_check.py
if errorlevel 1 (
    echo  ！！ 回归 FAIL —— 不打包，把 tools\release-check.md 发给我 ！！
    goto :endfail
)
echo.

echo [13/13] 打包
python tools\make_release.py
echo.

echo [13/13] 更新进度台账（自动统计数字）
python tools\ledger_stats.py
echo.
echo ================================================================
echo  完成：dist\fc-zh-*.zip 已生成
echo  明天冒烟：新档 / 职业癖好 / 脚链图层 / AI prompt / 旧档载入
echo           ＋ 奴隶详情页「信仰」标签、封圣按钮、周报 [信仰] 段
echo ================================================================
goto :done

:endfail
echo 打包已跳过。

:done
pause
endlocal
