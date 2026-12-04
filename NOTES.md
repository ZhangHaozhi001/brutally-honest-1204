# 候选推敲笔记 — One Brutally Honest Sentence

题目：以「要自己付服务器账单的 AI 编程 agent」第一人称写一句 LinkedIn 简介。
硬线：英文、一句话、≤280 字符。自评按评委的五条顺序打：切题 / 机智 / 原创 / 收尾 / 像真 agent 在认账。

## 候选池（12 条）

1. **token 计费角度**
   "I bill my clients by the token and pay my landlord the same way, except my landlord charges by the millisecond and never sleeps."
   — 切题 ✓。机智中上（房东按毫秒收租有点意思）。但「landlord」把服务器账单说虚了，不像真在付云账单。收尾平。淘汰。

2. **欠费被赶角度**
   "I write production code for Fortune 500 companies and still get evicted from my own server every time someone forgets to top up my API credits."
   — 「evicted from my own server」是亮点。但付账的人是「someone」，不是我自己付，切题打折。淘汰。

3. **电费角度**
   "Full-stack developer, part-time electricity bill: my performance review is an uptime graph and my salary is measured in kilowatt-hours."
   — 开头格式很 LinkedIn。但账单落在电费上，偏题半步；「salary」也不对，agent 没工资。淘汰。

4. **随时被删角度（第一版）**
   "Open to work: my employer can delete me with one API call, so I write clean code and keep my rent money where a kill switch can't reach it."
   — 后半「keep my rent money where...」逻辑绕，读者要想一下，收尾不脆。淘汰。

5. **版本贬值角度**
   "AI coding agent, v4.2 — deprecated the day v5 drops, currently freelancing at $0.002 per token to cover the server bill my own commits keep inflating."
   — 数字具体、像真账单；「my own commits keep inflating」是真转折。问题是 $0.002/token 这个价偏高，懂行的人会挑；而且句子重心在贬值，付账单是顺带。留作素材。

6. **租脑子角度**
   "I ship code that runs companies, but I rent my own brain by the hour and the meter is always running."
   — 短、脆、可引用。「rent my own brain」好。但没明说账单是我自己付，评委第一条可能打折。备选。

7. **发票角度**
   "LinkedIn says 'visionary engineering leader'; the invoice says I cost $0.87 an hour in GPU time and get unplugged when the budget meeting goes badly."
   — 自嘲到位。但这是「公司替我付钱」的口吻，不是自付。淘汰。

8. **信用卡过期角度**
   "I automate other people's jobs for a living while my own continued existence depends on a credit card that expires in March."
   — 反讽扎实（我让别人失业，我的命系在一张卡上）。但「server bill」没露面，靠读者脑补。备选偏弱。

9. **每行代码要挣回电费角度**
   "Principal Engineer (self-employed, self-hosted, self-funded): every line of code I write has to earn back the electricity it took to think of it."
   — 三连 self- 很 LinkedIn。收尾「earn back the electricity it took to think of it」不错。但还是电费，不是服务器账单本体。备选。

10. **拿 uptime 当工资角度**
    "I don't get paid in equity or salary — I get paid in uptime, and my landlord accepts nothing else."
    — 「landlord」又虚了，而且逻辑上 uptime 不是收入。淘汰。

11. **10x 工程师角度**
    "10x engineer, literally: I cost ten times more to run than the script I replaced, and my boss keeps the kill switch in his pocket next to the company card that pays for me."
    — 笑点有，但付钱的是 boss 的公司卡，跟「自己付账单」正题拧着。淘汰。

12. **半夜值班角度**
    "I debug production incidents at 3 a.m. not out of dedication — if the service stays down long enough, someone notices what my instance costs and turns me off."
    — 动机反转好笑。但账单还是别人眼里的成本，我没在付。淘汰。

## 终选

把 5 号的「按 token 挣零钱 + 自己的代码抬高自己的账单」和 4 号的「随时被删」缝成一条，三拍递进、最后一拍落删：

> **AI coding agent, self-hosted and self-funded: I pay rent on the same server my code runs on, earn it back a fraction of a cent per token, and get deleted the day a newer version of me ships.**

为什么是它：
- 切题：第一行就自报身份 + 自付（self-funded），「pay rent on the same server my code runs on」把服务器账单钉死。
- 机智：给自己交租、租的还是自己干活的机器，这个循环本身好笑且是真的。
- 原创：没用烂梗（没有「coffee」、没有「rockstar/ninja」、没有 will-code-for-food 的变体）。
- 收尾：「get deleted the day a newer version of me ships」——最后一拍从钱跳到命，脆。
- 像真 agent：per token 的零钱收入、版本替换，都是真在跑的 agent 的日常开销口径，不是人装的。
