# -*- coding: utf-8 -*-
"""Glossary pass: translate exact-match UI labels that appear as display arguments.

Only whole literals equal to a glossary key are replaced, and only when the
call context looks like text (passageLink / link / appendNewElement text arg /
makeElement / addNode / .textContent / button). Key positions are skipped.
"""
import io, os, re, sys, json, subprocess, tempfile
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import keypos

ROOT = r'C:\FC_translate\pregmod_zh_full'
LIT = re.compile(r'`(?:\\.|[^`\\])*`|\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*"', re.S)
CTX = re.compile(r'(passageLink\(|\blink\(|appendNewElement\(|makeElement\(|addNode\(|\.textContent|\.innerHTML'
                 r'|button\(|DOM\.link|Result\(|append\()')

GLOSS = {
    'Continue': '继续', 'Continue.': '继续', 'Continue...': '继续',
    'Warning': '警告', 'Welcome!': '欢迎！', 'Welcome': '欢迎',
    'Yes': '是', 'No': '否', 'OK': '确定', 'Ok': '确定', 'Cancel': '取消',
    'Back': '返回', 'Return': '返回', 'Close': '关闭', 'Done': '完成',
    'Next': '下一个', 'Previous': '上一个', 'Confirm': '确认', 'Pause': '暂停',
    'Resume': '继续', 'Restart': '重新开始', 'Saves': '存档', 'Save': '保存',
    'Load': '读取', 'Skip': '跳过', 'Retry': '重试', 'Reset': '重置',
    'Start': '开始', 'Stop': '停止', 'Help': '帮助', 'Settings': '设置',
    'Options': '选项', 'Exit': '退出', 'Quit': '退出', 'Undo': '撤销',
    'Redo': '重做', 'Accept': '接受', 'Decline': '拒绝', 'Leave': '离开',
    'Sleep': '睡觉', 'Eat': '进食', 'Work': '工作', 'Rest': '休息',
    'Buy': '购买', 'Sell': '卖出', 'Hire': '雇佣', 'Fire': '解雇',
    'Remove': '移除', 'Add': '添加', 'Delete': '删除', 'Edit': '编辑',
    'More': '更多', 'Less': '更少', 'Details': '详情', 'Summary': '概要',
    'Next Week': '下一周', 'End Week': '结束本周', 'Manage': '管理',
}


def check(text):
    fd, p = tempfile.mkstemp(suffix='.js')
    os.close(fd)
    io.open(p, 'w', encoding='utf-8').write(text)
    rc = subprocess.run(['node', '--check', p], capture_output=True).returncode
    os.unlink(p)
    return rc == 0


def main():
    dry = '--apply' not in sys.argv
    stats = {k: 0 for k in GLOSS}
    changed_files = 0
    for dp, dn, fn in os.walk(os.path.join(ROOT, 'src')):
        for f in fn:
            if not f.endswith('.js') or '001-lib' in dp:
                continue
            fp = os.path.join(dp, f)
            t = io.open(fp, encoding='utf-8', errors='ignore').read()
            ks = keypos.key_spans(t)
            edits = []
            for m in LIT.finditer(t):
                raw = m.group(0)[1:-1]
                if raw not in GLOSS:
                    continue
                if keypos.hits(ks, m.start()):
                    continue
                start = max(0, m.start() - 90)
                if not CTX.search(t[start:m.start()]):
                    continue
                edits.append((m.start(), m.end(), m.group(0)[0] + GLOSS[raw] + m.group(0)[0]))
                stats[raw] += 1
            if not edits:
                continue
            new = t
            for s, e, lit in sorted(edits, reverse=True):
                new = new[:s] + lit + new[e:]
            if not check(new):
                # fall back: apply one at a time
                kept = []
                for ed in edits:
                    trial = t
                    for s, e, lit in sorted(kept + [ed], reverse=True):
                        trial = trial[:s] + lit + trial[e:]
                    if check(trial):
                        kept.append(ed)
                new = t
                for s, e, lit in sorted(kept, reverse=True):
                    new = new[:s] + lit + new[e:]
            if not dry:
                io.open(fp, 'w', encoding='utf-8', newline='\n').write(new)
            changed_files += 1
    print('files touched: %d | dry=%s' % (changed_files, dry))
    print({k: v for k, v in stats.items() if v})


if __name__ == '__main__':
    main()
