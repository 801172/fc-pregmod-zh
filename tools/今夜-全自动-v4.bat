@echo off
chcp 65001 >nul
cd /d "%~dp0.."
setlocal enabledelayedexpansion

REM ============================================================
REM  今夜全自动 v4 —— 先翻译，再宏重写，再写 mod 文本，再润色，最后编译打包
REM  全程本地 Ollama qwen3:14b；不 commit、不 push
REM  顺序按用户要求：翻译 -> 宏重写 -> mod 文本 -> 润色
REM ============================================================
set OLLAMA_HOST=http://127.0.0.1:11434
set LOCAL_MODEL=qwen3:14b
set MOD_ENDPOINT=http://127.0.0.1:11434/v1/chat/completions
set MOD_MODEL=qwen3:14b
set MOD_CHUNK=20

echo ================================================================
echo  今夜全自动 v4
echo  1 索引校验  2 翻译补译  3 状态尾单  4-5 宏重写
echo  6 mod 文本  7 mod 润色  8 文本校验  9 同步  10 重编+
echo  门禁  11 定论表  12 回归  13 打包  14 台账
echo ================================================================

echo [1/14] 字面量索引校验
python tools\literal_index_snapshot.py verify
if errorlevel 1 (
    echo  ！！ 队列字面量已变动 —— 停止 ！！
    goto :endfail
)

echo [2/14] 翻译补译（缺失/半译/残段，本地 Ollama）
python tools\translate_missing.py run --batch 8 --model %MOD_MODEL%
python tools\translate_missing.py apply --dry-run
python tools\translate_missing.py apply

echo [3/14] 状态字段尾单
python tools\fix_state_values_tail.py --apply

echo [4/14] 宏重写第一轮
python tools\macro_rewrite.py run --limit 300
echo [5/14] 宏重写第二轮 + 回填 + 统计
python tools\macro_rewrite.py run --limit 300
python tools\macro_rewrite.py apply
python tools\macro_rewrite.py stat

echo [6/14] mod 文本：批 1-7，共 1333 槽（本地模型写）
python tools\mod_text_run.py --ping
if errorlevel 1 (
    echo  ！ 本地模型不在线，跳过文本生成
    goto :skippolish
)
python tools\mod_text_run.py --all --chunk %MOD_CHUNK% --endpoint %MOD_ENDPOINT% --model %MOD_MODEL% --merge

echo [7/14] mod 文本润色（改得更黄暴重口，不丢准确性）
python tools\mod_text_polish.py --all --chunk 6 --endpoint %MOD_ENDPOINT% --model %MOD_MODEL% --merge
:skippolish

echo [8/14] 文本槽校验
python tools\text_slot_check.py

echo [9/14] mod 组件同步进源码
python tools\sync_mod_to_source.py
if errorlevel 1 (
    echo  ！！ 同步失败（语法不过），停止编译 ！！
    goto :endfail
)

echo [10/14] 重新编译 + 门禁（RED 必须 362）
call tools\build_with_gate.bat

echo [11/14] 门禁定论总表
python tools\gate_master.py

echo [12/14] 发布前回归
python tools\release_check.py
if errorlevel 1 (
    echo  ！！ 回归 FAIL —— 不打包，把 tools\release-check.md 发给我 ！！
    goto :endfail
)

echo [13/14] 打包
python tools\make_release.py

echo [14/14] 更新进度台账
python tools\ledger_stats.py
echo ================================================================
echo  完成：dist\fc-zh-*.zip
goto :done

:endfail
echo 打包已跳过（见上面的停止原因）。

:done
pause
endlocal
