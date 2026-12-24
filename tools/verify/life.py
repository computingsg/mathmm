# Independent check of the twelve "Maths in Life" pages: answers are recomputed by counting or searching where possible.
import itertools, json, math, os, subprocess, sys
from collections import deque
from fractions import Fraction as F
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PAGES = ['p1L5', 'p1L6', 'p2L6', 'p2L7', 'p3L5', 'p3L6', 'L3', 'L4', 'p5L4', 'p5L5', 'p6L5', 'p6L6']
js = f"""import {{ TOPICS }} from './js/content/index.js'; import {{ RAIN }} from './js/content/life-draw.js'; const out = {{}};
for (const t of {json.dumps(PAGES)}) for (const q of TOPICS[t].practice) out[t + '/' + q.id] = q.type === 'mcq' ? [].concat(q.answer).map(i => q.options[i].replace(/<[^>]*>/g, '')) : q.blanks.map(b => b.answer);
console.log(JSON.stringify([out, RAIN]));"""
stored, RAIN = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
W = {}
def put(page, **k):
    for q, v in k.items(): W[f'{page}/{q}'] = v if isinstance(v, list) else [v]
num = lambda s: int(''.join(str('၀၁၂၃၄၅၆၇၈၉'.index(c)) if c in '၀၁၂၃၄၅၆၇၈၉' else c for c in s))
put('p1L5', a=10 - 7, b=next(f'{a} and {b}' for a, b in [(6, 4), (7, 4), (5, 4), (8, 3)] if a + b == 10), c=9 + 4, d=[10 - 8, 6 - 2], e=15 - 10, f=16 - 9, g=7 + 5 + 3, h=2 * 10 + 4)
put('p1L6', a=str(num('၄၇')), b=str(num('၃၀၀')), c=next(s for s in ['၂၆', '၆၂', '၂၉', '၅၆'] if num(s) == 26), d=num('၇') + num('၅'), e=max(['၁၉', '၃၁', '၂၈', '၁၃'], key=num), f=num('၁၉') + 1,
    i='50', j=next(s for s in ['၂၅', '၅၂', '၅၀', '၇'] if num(s) == 5 * 10 + 2),
    g=min(10 * a + b for a, b in itertools.permutations([3, 1, 4], 2)), h=''.join(map(str, range(1, 13))).count('1'))
D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
on = lambda d, n: D[(D.index(d) + n) % 7]
cal = lambda first, n, d: sum(on(first, i) == d for i in range(n))
put('p2L6', a='Monday', b=on('Thursday', 14), c=on('Sunday', 10), d=24 - (3 + 4 + 2 + 1 + 3 + 5 + 4), e=1 + 3, f=25, g=on('Monday', 19), h=[cal('Sunday', 30, 'Sunday'), cal('Sunday', 30, 'Tuesday')])
o = {'Milk tea': 12, 'Green tea': 8, 'Samusas': 10, 'Buns': 5}
put('p2L7', a=o['Green tea'], b=13, c=max(o, key=o.get), d=o['Samusas'] - o['Buns'], e=sum(o.values()), f=14 // 2, g=[20, (35 - 20) // 5], h=30 - 9 - 6 - 7)
P = ['Nyaungshwe', 'Nampan', 'Heho', 'Kalaw', 'Indein']
place = lambda d: P[(d - 1) % 5]
put('p3L5', a=[d for d in range(3, 60) if place(d) == 'Nampan'][:3], b=place(20), c=place(34), d=45 * 6, e=len(range(3, 31, 5)), f=sum(place(d) != 'Kalaw' for d in range(1, 31)), g=next(d for d in range(1, 99) if d % 5 == 0 and d % 7 == 0), h=next(d for d in (7, 14, 21, 28) if place(d) == 'Nyaungshwe'))
certain = next(n for n in range(1, 10) if all(len(set(c)) < n for c in itertools.combinations([0] * 3 + [1] * 3 + [2] * 3, n) if n > 1) and n > 1)
bags = {'7 red and 3 gold': F(7, 10), '3 red and 7 gold': F(3, 10), '5 red and 5 gold': F(1, 2), '10 gold': F(0)}
put('p3L6', a='Certain', b='Unlikely', c='4 red and 4 blue', d='The day after Friday is Saturday.', e='Red', f=6 - 1, g=max(bags, key=lambda b: bags[b] ** 14 * (1 - bags[b]) ** 6), h=certain)
put('L3', a=325, b=[50, 175], c=4000 * 25 // 100, d=8, e='1 kg' if 1 > .5 * 1.6 else '50 ticals', f=5000 - 2400 * 150 // 100, g='Stall A' if 3200 / 1.6 < 2100 else 'Stall B', h=len({sum(c) for r in range(1, 5) for c in itertools.combinations([5, 10, 20, 50], r)}))
M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'August', 'September', 'October', 'Nov', 'Dec']
Y, Z = RAIN['Yangon'], RAIN['Mandalay']
m = Z[4:9]; low = m.index(min(m))
assert 0 < low < 4 and m[:low + 1] == sorted(m[:low + 1], reverse=True) and m[low:] == sorted(m[low:])
real = {'Yangon': [.4, 3.1, 12.4, 37.8, 328.1, 565.6, 605.8, 570.7, 393.7, 200.3, 58.6, 6.8], 'Mandalay': [.9, 3.8, 5.8, 40.4, 130.0, 99.5, 74.7, 132.9, 157.1, 130.7, 36.4, 4.9]}
assert all([math.floor(v + .5) for v in real[c]] == RAIN[c] for c in real) and sum(Y) == 2784
put('L4', a=M[Y.index(max(Y))], b=Y[6] - Y[5], c=[n for n, v in zip(M, Y) if v > 500], d=Z[8] - Z[6], e='It falls first, then it rises.', f=sum(Y[5:8]), g=min(['2 times', '4 times', '10 times', '40 times'], key=lambda s: abs(int(s.split()[0]) - Y[7] / Z[7])), h=[sum(Y) / 12, sum(v > sum(Y) / 12 for v in Y)])
rib = range(1, 25)
put('p5L4', a=30, b=90, c=360 // 18, d=45, e=next(s for s in ['10', '12', '15', '18'] if any(k * 360 == 90 * int(s) for k in range(1, 20))), f=[45, 67.5], g=[sum(r % 12 == 0 for r in rib), sum(r % 3 != 0 and r % 4 != 0 for r in rib)], h=[n for n in range(1, 20) if 360 % n == 0 and 360 / n < 25])
t = lambda s: int(s[:2]) * 60 + int(s[3:])
end = t('11:40') + 60 + 25 + 120
put('p5L5', a=[2, 35], b=t('10:02') - t('09:15'), c=t('15:03') - t('14:27'), d='39', e=min(['0.4 km', '1.2 km', '3.9 km', '12 km'], key=lambda s: abs(float(s.split()[0]) - 46 / 39)), f=18.4, g=60 * 46 // (22 + 24), h=[end // 60, end % 60])
assert t('12:20') - t('09:15') == t('16:45') - t('13:40') == 185
put('p6L5', a=120000, b=108, c=2200, d='It is 20 kyats less.' if 2200 * .9 == 1980 else '', e=60, f=120, g=[120 * 400 - 150 * 200, 100 * (120 * 400 - 150 * 200) // (150 * 200)], h=next(u for u in range(1000, 300000, 1000) if u * 115 == 27600000))
def pour():
    seen, q = {(0, 0)}, deque([((0, 0), 0)])
    while q:
        (a, b), n = q.popleft()
        if 4 in (a, b): return n
        k, j = min(a, 3 - b), min(b, 5 - a)
        for s in [(5, b), (a, 3), (0, b), (a, 0), (a - k, b + k), (a + j, b - j)]:
            if s not in seen: seen.add(s); q.append((s, n + 1))
put('p6L6', a=48, b=128, c=57600, d=9, e=[2, 8], f=16 // 2 * 8 // 4, g=int(F(22, 7) * F(7, 2) ** 2 * 8), h=pour())
bad = 0
for k in sorted(set(W) | set(stored)):
    a, b = W.get(k), stored.get(k)
    ok = a is not None and b is not None and len(a) == len(b) and all(x == y if isinstance(y, str) else abs(x - y) < 1e-9 for x, y in zip(a, b))
    if not ok: bad += 1; print('BAD', k, 'computed', a, 'stored', b)
print(f'life: {len(stored)} questions, {bad} problems'); sys.exit(bool(bad))
