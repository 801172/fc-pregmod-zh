@echo off
chcp 65001 >nul
cd /d "%~dp0.."
setlocal enabledelayedexpansion

REM ============================================================
REM  今夜全自动 v3 —— 汉化宏重写 + 宗教 mod 文本(7 批 1333 槽) + 同步 + 重编 + 打包 + 台账
REM  全程本地，零云端；不 commit、不 push
REM  本地模型默认：http://127.0.0.1:8080/v1/chat/completions
REM  散文全部由本地模型写；本脚本只负责"喂槽位 / 校验 / 合并 / 构建"
REM ============================================================
set MOD_ENDPOINT=http://127.0.0.1:8080/v1/chat/completions
set MOD_MODEL=local-model
set MOD_CHUNK=20

echo ================================================================
echo  今夜全自动 v3（13 步）
echo  1 索引校验  2 尾单  3-4 宏重写  5 回填
echo  6 mod 文本(批1-6)  7 文本校验  8 同步模块
echo  9 重编+门禁  10 定论表  11 回归  12 打包  13 台账
echo ================================================================
echo.

echo [1/13] 字面量索引校验
python tools\literal_index_snapshot.py verify
if errorlevel 1 (
    echo  ！！ 队列字面量已变动 —— 停止 ！！
    goto :endfail
)
echo.

echo [2/13] 状态字段尾单
python tools\fix_state_values_tail.py --apply
echo.

echo [3/13] 宏重写第一轮
python tools\macro_rewrite.py run --limit 300
echo.

echo [4/13] 宏重写第二轮（重试 reject）
python tools\macro_rewrite.py run --limit 300
echo.

echo [5/13] 回填 + 统计
python tools\macro_rewrite.py apply
python tools\macro_rewrite.py stat
echo.

echo [6/13] 宗教 mod 文本：批 1-7，共 1333 槽（本地模型写散文）
python tools\mod_text_run.py --ping
if errorlevel 1 (
    echo  ！ 本地模型未启动（%MOD_ENDPOINT%），本步跳过：汉化与构建照常进行
    goto :skipmod
)
python tools\mod_text_run.py --all --chunk %MOD_CHUNK% --endpoint %MOD_ENDPOINT% --model %MOD_MODEL% --merge
if errorlevel 1 (
    echo  ！ 有批次未跑完，已保留 inbox，明早可续跑：
    echo     python tools\mod_text_run.py --all --merge
)
:skipmod
echo.

echo [7/13] 文本槽校验（长度/占位符/词表/禁用词）
python tools\text_slot_check.py
echo.

echo [8/13] mod 组件同步进源码
python tools\sync_mod_to_source.py
if errorlevel 1 (
    echo  ！！ 同步失败（语法不过），停止编译 ！！
    goto :endfail
)
echo.

echo [9/13] 重新编译 + 门禁（RED 必须 362）
call tools\build_with_gate.bat
echo.

echo [10/13] 门禁定论总表
python tools\gate_master.py
echo.

echo [11/13] 发布前回归
python tools\release_check.py
if errorlevel 1 (
    echo  ！！ 回归 FAIL —— 不打包，把 tools\release-check.md 发给我 ！！
    goto :endfail
)
echo.

echo [12/13] 打包
python tools\make_release.py
echo.

echo [13/13] 更新进度台账（自动统计数字）
python tools\ledger_stats.py
echo.
echo ================================================================
echo  完成：dist\fc-zh-*.zip
echo  明早冒烟：新档 / 职业癖好 / 脚链图层 / AI prompt / 旧档载入
echo           ＋ 奴隶详情页「信仰」标签、封圣按钮、周报 [信仰] 段
echo           ＋ 结婚页种族提示行（真天使禁血 / 伪天使要够变态 / 恶魔契约）
echo ================================================================
goto :done

:endfail
echo 打包已跳过（见上面的停止原因）。

:done
pause
endlocal
