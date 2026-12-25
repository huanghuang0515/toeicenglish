// 文法資料庫：24 週，每週一個主題（教學 + 例句 + 用法說明 + 多益考點）
window.GRAMMAR = [
{wk:1,t:"句子結構與八大詞性",lv:1,
 teach:["英文句子的最小單位是「主詞 + 動詞」。多益 Part 5 有將近一半的題目，只要你能判斷「這個空格需要什麼詞性」就能直接選出答案，完全不需要看懂整句意思。","先學會拆句：找出主詞（誰）、動詞（做什麼）、受詞（對誰做）。剩下的形容詞、副詞、介系詞片語都是「裝飾品」，可以先用括號括起來略過。","五大句型：S+V（我走）、S+V+C（我是學生）、S+V+O（我讀書）、S+V+O+O（我給他書）、S+V+O+C（我叫他 Tom）。"],
 pts:[
  {r:"名詞當主詞／受詞",d:"句子的主詞和受詞位置只能放名詞（或動名詞、名詞子句）。",ex:"The <b>manager</b> approved the <b>request</b>.",exzh:"經理核准了這項請求。"},
  {r:"形容詞修飾名詞",d:"形容詞放在名詞前面，或放在 be 動詞後面當補語。",ex:"We need a <b>reliable</b> supplier. / The report is <b>accurate</b>.",exzh:"我們需要可靠的供應商。／這份報告很準確。"},
  {r:"副詞修飾動詞、形容詞、副詞、整句",d:"副詞不修飾名詞。看到空格前後是完整句子，答案八成是副詞。",ex:"Sales grew <b>rapidly</b> last quarter.",exzh:"上一季銷售快速成長。"},
  {r:"介系詞後面接名詞",d:"介系詞（in, on, at, for, with…）後面只能接名詞或動名詞，不能接原形動詞。",ex:"She is responsible for <b>training</b> new staff.",exzh:"她負責訓練新進員工。"}],
 trap:"【多益考點】Part 5 看到四個選項長得很像（access / accessible / accessibly / accessibility），這就是純詞性題。解法：遮住選項，先判斷空格缺什麼詞性 → 主詞／受詞位置選名詞、名詞前選形容詞、完整句子中選副詞。這一招一次能救 8–12 分。"},

{wk:2,t:"現在簡單式 vs. 現在進行式",lv:1,
 teach:["現在簡單式講「習慣、事實、時刻表」；現在進行式講「此刻正在進行、近期暫時的狀態、已安排好的未來」。","多益商業情境中，公司政策、營業時間、產品規格用簡單式；施工中、整修中、試營運中用進行式。"],
 pts:[
  {r:"現在簡單式：習慣與事實",d:"主詞是第三人稱單數時動詞要加 -s／-es。",ex:"The store <b>opens</b> at nine and <b>closes</b> at eight.",exzh:"這家店九點開門、八點打烊。"},
  {r:"現在進行式：此刻進行中",d:"be + V-ing。",ex:"The lobby <b>is being renovated</b> this month.",exzh:"大廳這個月正在整修。"},
  {r:"進行式表「已安排好的未來」",d:"與未來時間副詞連用時，進行式可表確定的近期安排。",ex:"We <b>are meeting</b> the client on Thursday.",exzh:"我們週四要和客戶會面。"},
  {r:"狀態動詞不用進行式",d:"know, believe, belong, own, need, prefer, contain 等通常不加 -ing。",ex:"The package <b>contains</b> three samples.（✓）/ is containing（✗）",exzh:"這個包裹內含三個樣品。"}],
 trap:"【多益考點】看到 every day / usually / always / regularly → 簡單式；看到 now / currently / at the moment / this week → 進行式。Part 5 的時態題有六成靠「時間副詞」就能秒選。"},

{wk:3,t:"過去簡單式與過去進行式",lv:1,
 teach:["過去簡單式＝過去某時間點「已完成」的動作，常與明確的過去時間連用（yesterday, last week, in 2019, two days ago）。","過去進行式＝過去某時刻「正在進行」的背景動作，常與過去簡單式搭配：長動作（進行式）被短動作（簡單式）打斷。"],
 pts:[
  {r:"過去式必配過去時間",d:"句中只要出現明確過去時間，一定用過去式，不可用現在完成式。",ex:"We <b>received</b> your invoice <b>last Friday</b>.",exzh:"我們上週五收到您的請款單。"},
  {r:"過去進行式：被打斷的動作",d:"was／were + V-ing，常與 when 連用。",ex:"I <b>was reviewing</b> the contract when the call <b>came</b> in.",exzh:"我正在看合約時電話進來了。"},
  {r:"while 接長動作、when 接短動作",d:"while + 過去進行式；when + 過去簡單式。",ex:"<b>While</b> the team was testing the app, the server <b>crashed</b>.",exzh:"團隊在測試 App 時，伺服器當機了。"}],
 trap:"【多益考點】ago 一定配過去式（three days ago → arrived）；for the past three days 一定配現在完成式（have arrived）。這組「時間標記 ↔ 時態」的對應是 Part 5 送分題，務必背熟。"},

{wk:4,t:"現在完成式與完成進行式",lv:2,
 teach:["現在完成式（have／has + p.p.）談的是「從過去持續到現在」或「過去發生、影響到現在」。它的重點永遠在「現在」，不在過去。","中文沒有這個時態，所以這是台灣考生最常錯的一關。訣竅：看到 since（自從）、for（持續）、already、yet、so far、recently、over the past…，幾乎都是現在完成式。"],
 pts:[
  {r:"since + 時間點 / for + 時間長度",d:"since 2020（自 2020 年起）、for five years（長達五年）。",ex:"She <b>has worked</b> here <b>since</b> 2019. / ... <b>for</b> six years.",exzh:"她從 2019 年就在這裡工作。／…已經六年了。"},
  {r:"already / yet / just",d:"already 用肯定句，yet 用否定與疑問句。",ex:"The shipment <b>has</b> not arrived <b>yet</b>.",exzh:"貨件還沒到。"},
  {r:"完成進行式強調「持續不斷」",d:"have been + V-ing，強調動作一直在進行。",ex:"Prices <b>have been rising</b> steadily since January.",exzh:"價格自一月起持續上漲。"},
  {r:"不可與明確過去時間連用",d:"have received yesterday（✗）→ received yesterday（✓）。",ex:"We <b>have received</b> three complaints <b>this week</b>.（this week 尚未結束，✓）",exzh:"我們這週已收到三件投訴。"}],
 trap:"【多益考點】Part 5 常把 since 2020 配上四個時態選項，答案一定是 has/have + p.p.。另一個高頻：over the past few years（過去幾年來）→ 完成式。"},

{wk:5,t:"未來式的五種表達",lv:2,
 teach:["英文談未來不只有 will。多益商業文件最常出現的其實是 be going to、現在進行式表未來，以及 be scheduled to / be due to 這類固定句型。"],
 pts:[
  {r:"will：當下決定、預測、承諾",d:"商業書信承諾事項最常用。",ex:"I <b>will send</b> you the revised draft by Friday.",exzh:"我會在週五前把修訂稿寄給你。"},
  {r:"be going to：已有計畫或有跡象",d:"計畫好的事、依現況判斷即將發生。",ex:"The company <b>is going to</b> open two new branches.",exzh:"公司打算再開兩家分店。"},
  {r:"be scheduled／due to V：排定要…",d:"公告與行程表最常見。",ex:"The audit <b>is scheduled to</b> begin on May 3.",exzh:"稽核排定五月三日開始。"},
  {r:"時間與條件副詞子句用現在式代替未來式",d:"when / if / before / after / as soon as / until 引導的子句中，不可用 will。",ex:"I'll call you as soon as the package <b>arrives</b>.（✓ arrives，不是 will arrive）",exzh:"包裹一到我就打給你。"}],
 trap:"【多益考點】「時間條件副詞子句用現在式」是 Part 5 經典陷阱題：As soon as we ______ the payment, we will ship the order. → 答案 receive，不是 will receive。只要看到 when / if / as soon as / until 開頭的子句，先刪掉所有含 will 的選項。"},

{wk:6,t:"被動語態",lv:2,
 teach:["被動語態＝be + p.p.，用在「動作的接受者比執行者重要」或「不想／不必說出執行者」時。多益的公告、說明、客服信件大量使用被動，因為商業書信講求客觀。","判斷訣竅：主詞「自己做」用主動，主詞「被處理」用被動。The report submitted（✗）→ The report was submitted（✓ 報告是被繳交的）。"],
 pts:[
  {r:"基本結構",d:"be + 過去分詞（+ by 執行者，常省略）。",ex:"All applications <b>are reviewed</b> by the committee.",exzh:"所有申請都由委員會審查。"},
  {r:"各時態的被動",d:"現在：is done／過去：was done／完成：has been done／未來：will be done／進行：is being done。",ex:"The system <b>will be upgraded</b> over the weekend.",exzh:"系統將在週末升級。"},
  {r:"情態助動詞被動",d:"must／can／should + be + p.p.。",ex:"Forms <b>must be submitted</b> by Friday.",exzh:"表格必須在週五前繳交。"},
  {r:"常見固定被動句型",d:"be located in（位於）、be based in（設於）、be entitled to（有權）、be scheduled for（排定）、be required to（被要求）。",ex:"Employees <b>are required to</b> wear ID badges.",exzh:"員工須配戴識別證。"}],
 trap:"【多益考點】判斷主動被動的萬用口訣：空格後面「有受詞」用主動，「沒受詞」用被動。The committee ______ the proposal.（後有受詞 the proposal → approved 主動）／The proposal ______ yesterday.（後無受詞 → was approved 被動）。"},

{wk:7,t:"不定詞 to V 與動名詞 V-ing",lv:2,
 teach:["哪些動詞後面接 to V、哪些接 V-ing，是多益 Part 5 固定會考的題型。與其死背清單，不如用語感分類：to V 偏向「未來、計畫、目的」；V-ing 偏向「已發生、經驗、事實」。"],
 pts:[
  {r:"只接 to V 的動詞",d:"want, plan, hope, decide, agree, offer, promise, expect, refuse, manage, afford, fail, intend, arrange。",ex:"The board <b>decided to postpone</b> the launch.",exzh:"董事會決定延後發表。"},
  {r:"只接 V-ing 的動詞",d:"enjoy, finish, avoid, consider, suggest, recommend, mind, postpone, deny, admit, quit, involve, anticipate。",ex:"We <b>recommend booking</b> your seats early.",exzh:"我們建議提早訂位。"},
  {r:"兩者皆可但意思不同",d:"stop to V（停下來去做）／stop V-ing（停止做）；remember to V（記得要做）／remember V-ing（記得做過）。",ex:"Remember <b>to attach</b> the file.（記得要附檔）/ I remember <b>attaching</b> it.（記得附過了）",exzh:"記得要附上檔案。／我記得我附過了。"},
  {r:"to 是介系詞的陷阱片語",d:"look forward to / be used to / be committed to / object to / contribute to + V-ing。",ex:"I look forward to <b>hearing</b> from you.（✓ hearing）",exzh:"期待您的回覆。"}],
 trap:"【多益考點】最常考的三個：look forward to + V-ing、be committed to + V-ing、be used to + V-ing（習慣於）vs. used to + V（過去曾經）。看到 to 不要反射性選原形動詞，先確認 to 是不定詞還是介系詞。"},

{wk:8,t:"情態助動詞",lv:2,
 teach:["情態助動詞（can, may, must, should, will, would, could, might）後面一律接原形動詞。它們負責表達「語氣」：能力、許可、義務、建議、推測。","商業情境中，語氣強弱很重要：must（強制）> should（建議）> may（可以）。多益公告常用 must／should，客服信常用 would／could 表禮貌。"],
 pts:[
  {r:"must / have to：必須",d:"must 來自說話者的規定；have to 來自客觀情況。否定意思不同：must not（禁止）vs. don't have to（不必）。",ex:"Visitors <b>must</b> sign in at the front desk.",exzh:"訪客必須在櫃檯登記。"},
  {r:"should：建議、理應",d:"也可表合理推測。",ex:"The parts <b>should</b> arrive by Wednesday.",exzh:"零件應該在週三前會到。"},
  {r:"would / could：禮貌請求",d:"商業溝通的客氣說法。",ex:"<b>Could</b> you let me know your availability?",exzh:"可以告訴我您方便的時間嗎？"},
  {r:"must have + p.p.：對過去的推測",d:"「一定是…」。相對地 should have + p.p. 是「早該…卻沒做」。",ex:"They <b>must have sent</b> it to the wrong address.",exzh:"他們一定是寄到錯的地址了。"}],
 trap:"【多益考點】must not（禁止）vs. don't have to（不需要）的差別幾乎每場都考。另外注意：情態助動詞後面絕對是原形動詞，看到 can to go、must going 一律刪除。"},

{wk:9,t:"名詞、可數不可數與冠詞",lv:2,
 teach:["多益有一整類題目是「這個空格該填單數、複數、還是不可數名詞」。關鍵在於看前面的限定詞：a／an／each／every + 單數；many／few／several + 複數；much／little + 不可數。","商業高頻不可數名詞要特別記，因為它們在中文裡都「看起來可數」：information、equipment、furniture、luggage、merchandise、advice、research、feedback、access、staff。"],
 pts:[
  {r:"a / an：第一次提到、泛指一個",d:"發音是母音開頭用 an（an hour, an MBA），子音開頭用 a（a university, a one-day trip）。",ex:"We received <b>an</b> inquiry from <b>a</b> new client.",exzh:"我們收到一位新客戶的詢問。"},
  {r:"the：特指、雙方都知道的",d:"序數、最高級、唯一事物前面要加 the。",ex:"<b>The</b> manager reviewed <b>the</b> first proposal.",exzh:"經理審閱了第一份提案。"},
  {r:"不可數名詞不加 s、不加 a",d:"要計量用 a piece of / an item of。",ex:"We need more <b>information</b>（✗ informations）and two <b>pieces of</b> luggage.",exzh:"我們需要更多資訊與兩件行李。"},
  {r:"數量詞搭配",d:"many / few + 複數可數；much / little + 不可數；a lot of / plenty of 兩者皆可。",ex:"<b>Few</b> applicants had <b>much</b> experience.",exzh:"很少應徵者有豐富經驗。"}],
 trap:"【多益考點】Part 5 常見：______ of the equipment was damaged. 選項 Many / Much → equipment 不可數，答案 Much。把 10 個商業不可數名詞背起來，這題型就不會錯。"},

{wk:10,t:"代名詞與所有格",lv:1,
 teach:["代名詞要分清楚四種形式：主格（I, he, they）、受格（me, him, them）、所有格（my, his, their）、所有格代名詞（mine, his, theirs），再加上反身代名詞（myself, himself, themselves）。","判斷方法很機械：空格在動詞前＝主格；在動詞或介系詞後＝受格；名詞前＝所有格；名詞後面沒東西了＝所有格代名詞。"],
 pts:[
  {r:"主格 vs. 受格",d:"動詞與介系詞後面用受格。",ex:"Please send the file to <b>her</b> and <b>me</b>.（✓ 受格）",exzh:"請把檔案寄給她和我。"},
  {r:"所有格 + 名詞",d:"所有格後面一定要有名詞。",ex:"<b>Their</b> proposal was accepted.",exzh:"他們的提案被接受了。"},
  {r:"所有格代名詞獨立使用",d:"後面不接名詞。",ex:"This desk is <b>mine</b>; the one by the window is <b>hers</b>.",exzh:"這張桌子是我的，窗邊那張是她的。"},
  {r:"反身代名詞",d:"主詞與受詞是同一人，或用來強調「親自」。",ex:"The director <b>himself</b> attended the ceremony.",exzh:"主任親自出席了典禮。"}],
 trap:"【多益考點】高頻陷阱：its（它的，所有格）vs. it's（it is 的縮寫）vs. their / there / they're。另外 by oneself（獨自）、on one's own（靠自己）也常出現在 Part 5。"},

{wk:11,t:"形容詞與副詞：詞性判斷題",lv:2,
 teach:["這是多益 Part 5 數量最多的題型。核心規則只有一條：形容詞修飾名詞，副詞修飾「除了名詞以外的一切」（動詞、形容詞、其他副詞、整個句子）。","重要例外：感官與狀態動詞（be, become, seem, appear, look, feel, sound, taste, smell, remain, stay）後面接形容詞，不接副詞。The plan seems reasonable.（✓ 不是 reasonably）"],
 pts:[
  {r:"名詞前的空格 → 形容詞",d:"包含「冠詞 ___ 名詞」的結構。",ex:"We offer a <b>comprehensive</b> warranty.",exzh:"我們提供完整的保固。"},
  {r:"完整句子中的空格 → 副詞",d:"把副詞拿掉句子依然完整，這就是副詞的特徵。",ex:"The team worked <b>efficiently</b> under pressure.",exzh:"團隊在壓力下有效率地工作。"},
  {r:"副詞修飾形容詞／分詞",d:"常見組合：highly qualified、fully equipped、newly renovated、widely recognized。",ex:"The office is <b>fully</b> furnished.",exzh:"這間辦公室備有完整家具。"},
  {r:"連綴動詞後面接形容詞",d:"be, seem, become, remain, look, sound + 形容詞。",ex:"The results remain <b>inconclusive</b>.（✗ inconclusively）",exzh:"結果仍無定論。"}],
 trap:"【多益考點】注意「長得像副詞的形容詞」：friendly, costly, likely, timely, orderly, lively 都是形容詞，不是副詞。a timely response（✓ 及時的回覆）。還有一組意思會變的副詞：hard（努力）vs. hardly（幾乎不）、late（遲）vs. lately（最近）、near（近）vs. nearly（幾乎）。"},

{wk:12,t:"比較級與最高級",lv:2,
 teach:["一音節加 -er／-est；三音節以上用 more／most；兩音節看字尾（-y 結尾改 -ier，如 easy → easier）。多益除了基本變化，更愛考「比較句型」的固定搭配。"],
 pts:[
  {r:"比較級 + than",d:"看到 than 就一定是比較級。",ex:"This model is <b>more durable than</b> the previous one.",exzh:"這款比前一代更耐用。"},
  {r:"最高級 + the + in／of",d:"範圍用 in（地點、組織）或 of（同類）。",ex:"It is <b>the largest</b> distributor <b>in</b> the region.",exzh:"它是該區最大的經銷商。"},
  {r:"as + 原級 + as",d:"兩者相同；否定 not as／so … as。",ex:"The new system is <b>as reliable as</b> the old one.",exzh:"新系統和舊系統一樣可靠。"},
  {r:"比較級強調語",d:"much / far / significantly / considerably / even + 比較級（不可用 very）。",ex:"Costs were <b>significantly lower</b> this quarter.",exzh:"本季成本顯著較低。"},
  {r:"the + 比較級, the + 比較級",d:"越…就越…。",ex:"<b>The sooner</b> you register, <b>the better</b> your seat.",exzh:"越早報名，位子越好。"}],
 trap:"【多益考點】very 不能修飾比較級（very better ✗ → much better ✓）。另外 the more…the more 句型、one of the + 最高級 + 複數名詞（one of the best restaurants）都是 Part 5／Part 6 常客。"},

{wk:13,t:"介系詞（一）：時間與地點",lv:1,
 teach:["介系詞是多益送分題，但要靠「分類記憶」而不是逐個背。時間介系詞記住三層：at（點）、on（日）、in（月年以上）。地點也是三層：at（一點）、on（線／面）、in（空間內）。"],
 pts:[
  {r:"時間：at / on / in",d:"at 7 p.m.、at noon；on Monday、on May 3；in March、in 2024、in the morning。",ex:"The meeting starts <b>at</b> 9 a.m. <b>on</b> Monday <b>in</b> March.",exzh:"會議在三月的週一早上九點開始。"},
  {r:"期限：by vs. until",d:"by＝最晚在…之前（一次性完成）；until＝持續到…為止。",ex:"Submit it <b>by</b> Friday.（最晚週五交）/ The office is closed <b>until</b> Monday.（到週一前都關閉）",exzh:"最晚週五繳交。／辦公室到週一前都休息。"},
  {r:"期間：for / during / within",d:"for + 時間長度；during + 事件或期間名詞；within + 時間範圍內。",ex:"Repairs will be completed <b>within</b> three days.",exzh:"維修將在三天內完成。"},
  {r:"地點：at / on / in",d:"at the airport、on the second floor、in the conference room。",ex:"Her office is <b>on</b> the fifth floor <b>in</b> the east wing.",exzh:"她的辦公室在東翼五樓。"}],
 trap:"【多益考點】by vs. until 幾乎每回必考，判斷關鍵是動詞性質：一次性動作（submit, finish, arrive）配 by；持續性狀態（stay, remain, be closed, wait）配 until。另外 in two weeks（兩週後）vs. within two weeks（兩週內）也常混。"},

{wk:14,t:"介系詞（二）：固定搭配",lv:3,
 teach:["Part 5 有一類題目空格就是介系詞，這種題沒有邏輯可推，只能靠「動詞／形容詞／名詞 + 介系詞」的固定搭配。以下是多益出現率最高的幾組，建議整組背。"],
 pts:[
  {r:"動詞 + 介系詞",d:"apply for（申請）、comply with（遵守）、participate in（參加）、account for（佔／說明）、result in（導致）、result from（起因）、refrain from（避免）、specialize in（專精）、object to（反對）。",ex:"All vendors must <b>comply with</b> the regulations.",exzh:"所有廠商都須遵守規定。"},
  {r:"形容詞 + 介系詞",d:"be responsible for、be eligible for、be familiar with、be compatible with、be satisfied with、be aware of、be capable of、be subject to、be committed to。",ex:"The device is <b>compatible with</b> most routers.",exzh:"這台裝置與多數路由器相容。"},
  {r:"名詞 + 介系詞",d:"an increase in（…的增加）、a demand for（對…的需求）、access to（使用權）、a solution to（解決方案）、an effect on（對…的影響）。",ex:"There has been a sharp <b>increase in</b> demand <b>for</b> our products.",exzh:"我們產品的需求大幅增加。"},
  {r:"易混淆對照",d:"be familiar with sth.（人熟悉事）／be familiar to sb.（事為人所知）；apply for a job／apply to a company。",ex:"The brand is <b>familiar to</b> most consumers.",exzh:"這個品牌為多數消費者所熟知。"}],
 trap:"【多益考點】最常考前五名：comply with、account for、responsible for、eligible for、access to。背的時候請整組（動詞＋介系詞）一起唸出聲，不要只背單字。"},

{wk:15,t:"對等連接詞與相關連接詞",lv:2,
 teach:["對等連接詞（and, but, or, so, yet, for, nor）連接「文法地位相同」的兩個元素，這叫「平行結構」。多益非常愛考平行：名詞配名詞、動名詞配動名詞、不定詞配不定詞。","相關連接詞成對出現，固定搭配不能換：both A and B、either A or B、neither A nor B、not only A but also B、between A and B。"],
 pts:[
  {r:"平行結構",d:"and／or 連接的兩邊詞性必須相同。",ex:"The job involves <b>writing</b> reports and <b>attending</b> meetings.（✓ 兩邊都 V-ing）",exzh:"這份工作包含撰寫報告與出席會議。"},
  {r:"both A and B → 複數動詞",d:"Both 一定接複數。",ex:"<b>Both</b> the manager <b>and</b> the assistant <b>are</b> attending.",exzh:"經理和助理都會出席。"},
  {r:"either A or B / neither A nor B → 動詞配「最近的主詞」",d:"就近原則。",ex:"<b>Neither</b> the files <b>nor</b> the report <b>was</b> submitted.",exzh:"檔案和報告都沒有繳交。"},
  {r:"not only A but also B",d:"也可用 as well as 改寫；倒裝時 Not only 置句首要倒裝。",ex:"The plan is <b>not only</b> cost-effective <b>but also</b> easy to implement.",exzh:"這個方案不但符合成本效益，也容易執行。"}],
 trap:"【多益考點】相關連接詞是「填空送分題」：看到 between 找 and、看到 neither 找 nor、看到 not only 找 but also。另外 nor 之後的子句要倒裝：Nor does he plan to attend."},

{wk:16,t:"連接詞 vs. 介系詞 vs. 連接副詞",lv:3,
 teach:["這是多益最會害人的一組：三者中文都翻成「因為、雖然、所以」，但後面接的東西完全不同。連接詞後面接「子句（主詞+動詞）」；介系詞後面接「名詞（片語）」；連接副詞是副詞，不能連接兩個子句，前面要用句號或分號。"],
 pts:[
  {r:"原因",d:"連接詞：because / since / as + 子句；介系詞：because of / due to / owing to + 名詞；連接副詞：therefore / consequently。",ex:"The event was canceled <b>because</b> it rained. / <b>because of</b> the rain.",exzh:"活動因為下雨而取消。"},
  {r:"讓步（雖然）",d:"連接詞：although / though / even though + 子句；介系詞：despite / in spite of + 名詞；連接副詞：however / nevertheless。",ex:"<b>Although</b> sales fell, profits rose. / <b>Despite</b> the drop in sales, profits rose.",exzh:"雖然銷售下滑，獲利仍上升。"},
  {r:"對比",d:"while / whereas（連接詞）、unlike（介系詞）、on the other hand（連接副詞）。",ex:"<b>Whereas</b> the first quarter was slow, the second was strong.",exzh:"相較於第一季低迷，第二季表現強勁。"},
  {r:"連接副詞要加分號或句號",d:"不可只用逗號連接兩個完整句子（逗號黏合錯誤）。",ex:"Costs rose<b>;</b> <b>however</b>, revenue also increased.",exzh:"成本上升；不過營收也增加了。"}],
 trap:"【多益考點】必背三組對照：because（+子句）/ because of（+名詞）、although（+子句）/ despite（+名詞）、while（+子句）/ during（+名詞）。看到空格後面有主詞和動詞 → 選連接詞；只有名詞 → 選介系詞。"},

{wk:17,t:"關係代名詞",lv:2,
 teach:["關係代名詞（who, whom, which, that, whose）用來把兩個句子合成一句，同時扮演「連接詞 + 代名詞」兩個角色。先行詞是人用 who／whom，是物用 which，人物皆可用 that。","判斷用主格還是受格：關係代名詞後面「缺主詞」用 who／which／that；後面「主詞動詞都齊全、缺受詞」用 whom／which／that（口語常省略）。"],
 pts:[
  {r:"主格關係代名詞",d:"後面直接接動詞。",ex:"We hired a consultant <b>who</b> specializes in logistics.",exzh:"我們聘了一位專精物流的顧問。"},
  {r:"受格關係代名詞（可省略）",d:"後面接完整的主詞＋動詞。",ex:"The report (<b>that</b>) you requested is attached.",exzh:"您索取的報告已附上。"},
  {r:"所有格 whose",d:"後面一定接名詞，人與物皆可用。",ex:"Clients <b>whose</b> accounts are overdue will be notified.",exzh:"帳款逾期的客戶將會收到通知。"},
  {r:"介系詞 + 關係代名詞",d:"正式用法：the company for which she works（= the company which she works for）。",ex:"This is the supplier <b>with whom</b> we signed the contract.",exzh:"這就是我們簽約的那家供應商。"}],
 trap:"【多益考點】三個關鍵判斷：①先行詞是人還是物 ②後面缺主詞還是缺受詞 ③whose 後面必接名詞。另外注意：逗號後面不可用 that（非限定用法只能用 which／who）。"},

{wk:18,t:"關係副詞與名詞子句",lv:3,
 teach:["關係副詞（where, when, why, how）＝介系詞 + which。地點用 where、時間用 when、理由用 why。它們後面接「完整的句子」，這是和關係代名詞最大的差別。","名詞子句則是「整個子句當名詞用」，可當主詞、受詞或補語，由 that、whether、if 或疑問詞引導。"],
 pts:[
  {r:"where / when 後接完整句",d:"關係副詞後面不缺主詞也不缺受詞。",ex:"This is the warehouse <b>where</b> the goods are stored.",exzh:"這就是存放貨物的倉庫。"},
  {r:"that 引導名詞子句",d:"當受詞時 that 可省略。",ex:"The manager announced <b>that</b> the deadline would be extended.",exzh:"經理宣布期限將延長。"},
  {r:"whether / if：是否",d:"whether 可接 or not、可當主詞、可接不定詞；if 不行。",ex:"Please let us know <b>whether</b> you will attend.",exzh:"請告知您是否出席。"},
  {r:"疑問詞引導名詞子句用「直述語序」",d:"不可用疑問句倒裝。",ex:"Could you tell me <b>where the meeting is</b>?（✗ where is the meeting）",exzh:"可以告訴我會議在哪裡嗎？"}],
 trap:"【多益考點】where vs. which 的經典比較：the office which we visited（visited 缺受詞 → which）vs. the office where we met（met 不缺受詞 → where）。間接問句不倒裝也是 Part 5／Part 6 高頻。"},

{wk:19,t:"分詞與分詞構句",lv:3,
 teach:["現在分詞（V-ing）表「主動、正在進行」；過去分詞（p.p.）表「被動、已完成」。當分詞拿來修飾名詞時，判斷方式是問：這個名詞是「自己做」還是「被做」？","分詞構句是把副詞子句簡化：去掉連接詞與主詞（兩句主詞相同時），動詞改成 V-ing（主動）或 p.p.（被動）。多益 Part 6、Part 7 的長句大量使用。"],
 pts:[
  {r:"現在分詞：主動",d:"修飾「會做動作」的名詞。",ex:"The company <b>offering</b> the lowest bid won the contract.",exzh:"出價最低的公司拿到了合約。"},
  {r:"過去分詞：被動",d:"修飾「被處理」的名詞。",ex:"All items <b>purchased</b> online can be returned in store.",exzh:"所有線上購買的商品都可在門市退貨。"},
  {r:"情緒分詞",d:"-ing 形容事物（令人…），-ed 形容人（感到…）。",ex:"The results were <b>surprising</b>; the staff were <b>surprised</b>.",exzh:"結果令人驚訝；員工感到驚訝。"},
  {r:"分詞構句",d:"句首分詞的邏輯主詞必須是主句主詞。",ex:"<b>Founded</b> in 1985, the firm now employs 2,000 people.",exzh:"該公司成立於 1985 年，現有兩千名員工。"}],
 trap:"【多益考點】句首逗號前的分詞題：______ in 1985, the company has grown rapidly. → 公司是「被創立」，所以選 Founded（p.p.）不是 Founding。永遠先找主句主詞，再判斷主動被動。"},

{wk:20,t:"假設語氣",lv:3,
 teach:["假設語氣分三種：與現在事實相反、與過去事實相反、未來的可能。多益考得最多的其實是「建議、要求、命令類動詞後面的 that 子句要用原形動詞」這個規則。"],
 pts:[
  {r:"與現在事實相反",d:"If + 過去式, 主詞 + would／could + 原形。be 動詞用 were。",ex:"If I <b>were</b> you, I <b>would accept</b> the offer.",exzh:"如果我是你，我會接受這個條件。"},
  {r:"與過去事實相反",d:"If + had p.p., 主詞 + would have + p.p.。",ex:"If we <b>had ordered</b> earlier, the parts <b>would have arrived</b> on time.",exzh:"如果我們早點下單，零件就會準時到。"},
  {r:"建議／要求動詞 + that + 原形動詞",d:"suggest, recommend, request, insist, demand, propose, require, ask + that + S + 原形（should 省略）。",ex:"The auditor recommended that the policy <b>be</b> revised.（✓ be，不是 is）",exzh:"稽核人員建議修訂該政策。"},
  {r:"重要性形容詞句型",d:"It is essential／important／necessary／imperative that + S + 原形動詞。",ex:"It is essential that every form <b>be</b> signed.",exzh:"每份表格都必須簽名，這點非常重要。"}],
 trap:"【多益考點】「建議要求類動詞 + that + 原形動詞」每回幾乎必考一題，而且常用被動 be + p.p. 當陷阱：requested that the report be submitted（✓）。看到 suggest / recommend / request / insist / essential 後面的 that 子句，動詞一律選原形。"},

{wk:21,t:"主詞與動詞的一致",lv:2,
 teach:["主詞單數配單數動詞、複數配複數動詞，聽起來簡單，但多益會在主詞和動詞之間塞一長串修飾語讓你失焦。解法：先把介系詞片語、關係子句括起來，找出真正的主詞。"],
 pts:[
  {r:"介系詞片語不是主詞",d:"The list of items is…（主詞是 list，不是 items）。",ex:"The <b>box</b> of samples <b>has</b> arrived.",exzh:"那箱樣品已經送達。"},
  {r:"不定代名詞多為單數",d:"each, every, either, neither, one, everyone, something + 單數動詞。",ex:"<b>Each</b> of the applicants <b>was</b> interviewed.",exzh:"每位應徵者都接受了面試。"},
  {r:"部分詞看「of 後面」",d:"some／most／half／all／the rest／percent of + 名詞，動詞隨 of 後面的名詞。",ex:"Most of the <b>equipment</b> <b>was</b> replaced. / Most of the <b>items</b> <b>were</b> replaced.",exzh:"多數設備都已更換。／多數品項都已更換。"},
  {r:"集合名詞",d:"staff, team, committee, personnel 在美式英語常作複數概念處理。",ex:"The <b>personnel</b> <b>are</b> required to attend.",exzh:"全體人員都須出席。"}],
 trap:"【多益考點】最常見的陷阱是主詞後面接 along with / as well as / together with / in addition to + 名詞 ── 這些不會改變主詞的單複數：The manager, along with two assistants, is attending.（✓ is）。"},

{wk:22,t:"倒裝與強調句",lv:3,
 teach:["倒裝＝把助動詞或 be 動詞移到主詞前面。多益考的是「否定副詞置句首必須倒裝」與「only + 時間片語置句首倒裝」。","強調句型 It is／was + 被強調部分 + that…，可以強調主詞、受詞或副詞片語，是 Part 6、Part 7 常見的寫作手法。"],
 pts:[
  {r:"否定副詞置句首 → 倒裝",d:"Never, Seldom, Rarely, Hardly, Not only, No sooner, Under no circumstances。",ex:"<b>Never has</b> the company faced such strong competition.",exzh:"公司從未面臨如此激烈的競爭。"},
  {r:"Only + 時間／條件片語置句首 → 倒裝",d:"Only after／when／if／by。",ex:"<b>Only after</b> the inspection <b>will</b> the plant reopen.",exzh:"只有在檢查之後廠區才會重啟。"},
  {r:"強調句",d:"It is／was + 強調部分 + that + 其餘部分。",ex:"<b>It was</b> the marketing team <b>that</b> proposed the idea.",exzh:"提出這個點子的正是行銷團隊。"},
  {r:"So / Neither + 助動詞 + 主詞",d:"表示「也是／也不是」。",ex:"The first draft was rejected, and <b>so was</b> the second.",exzh:"第一版草稿被退回，第二版也是。"}],
 trap:"【多益考點】倒裝題的辨識：句首出現 Never / Rarely / Seldom / Not only / Only when 等，空格就要選「助動詞 + 主詞」的語序。這題在 Part 5 出現頻率不高（約每回 0–1 題），但只要認得句首信號就能快速得分。"},

{wk:23,t:"易混淆字與詞性陷阱總整理",lv:3,
 teach:["Part 5 大約 30% 是「詞彙辨義題」：四個選項詞性相同、意思相近，必須靠語意與搭配判斷。以下是多益出現率最高的混淆組，建議整理成自己的筆記反覆看。"],
 pts:[
  {r:"人 vs. 事",d:"applicant（申請人）/ application（申請書）；employee（員工）/ employment（僱用）；attendee（與會者）/ attendance（出席率）。",ex:"We received over 200 <b>applications</b> from qualified <b>applicants</b>.",exzh:"我們收到超過 200 份合格申請人的申請書。"},
  {r:"effective vs. efficient",d:"effective＝有效果（達成目的）；efficient＝有效率（不浪費資源）。",ex:"The new process is more <b>efficient</b>, and the ad campaign was highly <b>effective</b>.",exzh:"新流程更有效率，而廣告活動成效極佳。"},
  {r:"complimentary vs. complementary",d:"complimentary＝免費的／讚美的；complementary＝互補的。",ex:"Guests enjoy a <b>complimentary</b> breakfast.",exzh:"房客可享免費早餐。"},
  {r:"assure / ensure / insure",d:"assure sb.（向某人保證）、ensure that（確保）、insure（投保）。",ex:"We <b>assure</b> you that we will <b>ensure</b> timely delivery.",exzh:"我們向您保證會確保準時交貨。"},
  {r:"prospective / perspective / respective",d:"潛在的／觀點／各自的。",ex:"<b>Prospective</b> buyers toured the site.",exzh:"潛在買家參觀了現場。"}],
 trap:"【多益考點】其他必背組：economic（經濟的）/ economical（節省的）、considerable（相當多的）/ considerate（體貼的）、industrial（工業的）/ industrious（勤奮的）、successful（成功的）/ successive（連續的）、confident（有信心的）/ confidential（機密的）。"},

{wk:24,t:"多益文法總複習與解題策略",lv:3,
 teach:["最後一週不學新東西，而是把前 23 週整合成一套「解題流程」。Part 5 每題目標 20 秒內解完，把時間留給 Part 7。","判題三步驟：① 先看四個選項 → 判斷題型（詞性題／時態題／介系詞題／詞彙題／連接詞題）② 詞性題與文法題直接看空格前後，不必讀完整句 ③ 只有詞彙題才需要讀懂整句。"],
 pts:[
  {r:"選項長得像 → 詞性題",d:"遮住選項，先判斷空格需要什麼詞性。",ex:"The system operates ______ . → 完整句子後面 → 副詞 <b>efficiently</b>",exzh:"系統運作得很有效率。"},
  {r:"選項是同一動詞的不同時態 → 找時間標記",d:"since / for → 完成式；ago / last → 過去式；時間條件子句 → 現在式代替未來。",ex:"Since 2020, the firm <b>has expanded</b> into five markets.",exzh:"自 2020 年以來，公司已拓展到五個市場。"},
  {r:"選項是連接詞與介系詞混搭 → 看後面是子句還是名詞",d:"子句 → 連接詞（because, although, while）；名詞 → 介系詞（because of, despite, during）。",ex:"<b>Despite</b> the delay, the project finished on time.",exzh:"儘管延誤，專案仍如期完成。"},
  {r:"選項意思都通 → 詞彙搭配題",d:"靠固定搭配判斷：comply <b>with</b>、account <b>for</b>、responsible <b>for</b>、eligible <b>for</b>。",ex:"All branches must <b>comply with</b> the new guidelines.",exzh:"所有分店都必須遵守新準則。"},
  {r:"Part 6 多一個「上下文」維度",d:"時態與連接詞要看前後句，插入句題要看代名詞與指涉詞是否連貫。",ex:"Sales fell in the first half. <b>However</b>, they recovered strongly after June.",exzh:"上半年銷售下滑，不過六月後強勁回升。"}],
 trap:"【多益考點】考場時間分配建議：Part 5（30 題）10 分鐘、Part 6（16 題）8 分鐘、Part 7（54 題）55 分鐘。Part 5 遇到不確定的詞彙題先猜一個並標記，絕不糾結超過 30 秒 ── 省下的時間在 Part 7 能多拿好幾分。"}
];
