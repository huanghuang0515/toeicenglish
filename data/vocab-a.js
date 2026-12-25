// 單字資料庫 A：第 1–8 週（基礎為主）
// 欄位：w 單字 / kk KK音標 / lv 等級(1基礎 2中階 3高階) / wk 週次 / pos 詞性與例句 / note 用法說明
window.VOCAB_A = [
/* ===== Week 1 辦公室日常 ===== */
{w:"schedule",kk:"[ˈskɛdʒul]",lv:1,wk:1,pos:[
 {p:"n. 名詞",zh:"時間表、行程表",ex:"Please check the schedule before booking the room.",exzh:"訂會議室前請先確認時間表。"},
 {p:"vt. 及物動詞",zh:"安排、排定",ex:"The interview is scheduled for Monday at 10 a.m.",exzh:"面試排定在週一上午十點。"}],
 note:"多益最高頻字之一。be scheduled for + 時間（排定於）、be scheduled to V（預定要做）、ahead of schedule（提前）、behind schedule（落後進度）、on schedule（如期）。"},
{w:"attend",kk:"[əˈtɛnd]",lv:1,wk:1,pos:[
 {p:"vt. 及物動詞",zh:"出席、參加",ex:"All managers must attend the quarterly meeting.",exzh:"所有主管都必須出席季會。"},
 {p:"vi. 不及物動詞",zh:"照料、處理（+ to）",ex:"A technician will attend to the problem this afternoon.",exzh:"技術人員今天下午會處理這個問題。"}],
 note:"attend 作「出席」時是及物動詞，後面不加 to：attend a meeting（✓）/ attend to a meeting（✗）。attend to 才是「處理、照顧」。名詞 attendance（出席率）、attendant（服務員）。"},
{w:"department",kk:"[dɪˈpɑrtmənt]",lv:1,wk:1,pos:[
 {p:"n. 名詞",zh:"部門、科系",ex:"Contact the accounting department for reimbursement.",exzh:"報帳請聯絡會計部。"}],
 note:"常見部門：Sales（業務）、Marketing（行銷）、HR / Human Resources（人資）、R&D（研發）、Accounting（會計）、IT（資訊）。department store 是「百貨公司」，不是「部門商店」。"},
{w:"employee",kk:"[ˌɛmplɔɪˈi]",lv:1,wk:1,pos:[
 {p:"n. 名詞",zh:"員工、受僱者",ex:"The company offers all employees free health checkups.",exzh:"公司提供所有員工免費健康檢查。"}],
 note:"字尾 -ee 表「被…的人」（employee 受僱者、interviewee 受訪者、trainee 受訓者）；字尾 -er/-or 表「做…的人」（employer 雇主、interviewer 面試官）。多益常考這組對比。"},
{w:"available",kk:"[əˈveləbl̩]",lv:1,wk:1,pos:[
 {p:"adj. 形容詞",zh:"可取得的、有空的、有貨的",ex:"Dr. Chen is not available until three o'clock.",exzh:"陳醫師要到三點才有空。"}],
 note:"多益 Part 5 超高頻。可指「人有空」「物品有貨」「服務可使用」。be available for（可供…）、be available to V（可以做…）。名詞 availability（可用性、供應狀況）。"},
{w:"request",kk:"[rɪˈkwɛst]",lv:1,wk:1,pos:[
 {p:"n. 名詞",zh:"要求、請求",ex:"We received a request for additional samples.",exzh:"我們收到追加樣品的請求。"},
 {p:"vt. 及物動詞",zh:"要求、請求",ex:"The client requested that the report be revised.",exzh:"客戶要求報告要修改。"}],
 note:"request 後接 that 子句時用「原形動詞」(should 可省略)：requested that the report be revised（✓ be，不是 is）。片語：at the request of（應…要求）、upon request（一經要求）。"},
{w:"submit",kk:"[səbˈmɪt]",lv:1,wk:1,pos:[
 {p:"vt. 及物動詞",zh:"繳交、提交",ex:"Applicants must submit their résumés by Friday.",exzh:"應徵者必須在週五前繳交履歷。"}],
 note:"submit A to B（把 A 提交給 B）。注意拼字：submit → submitted / submitting（重複 t）。名詞 submission（提交、投稿件）。"},
{w:"deadline",kk:"[ˈdɛdˌlaɪn]",lv:1,wk:1,pos:[
 {p:"n. 名詞",zh:"截止期限",ex:"We need to extend the deadline for the proposal.",exzh:"我們需要延長提案的截止期限。"}],
 note:"meet the deadline（趕上期限）、miss the deadline（錯過期限）、extend / push back the deadline（延長期限）、tight deadline（緊迫的期限）。"},
{w:"notify",kk:"[ˈnotəˌfaɪ]",lv:1,wk:1,pos:[
 {p:"vt. 及物動詞",zh:"通知、告知",ex:"Please notify us of any change of address.",exzh:"地址若有異動請通知我們。"}],
 note:"notify sb. of sth.（通知某人某事）或 notify sb. that + 子句。受詞一定是「人」，不能說 notify the change（✗）。名詞 notification（通知）、notice（通知單、注意）。"},
{w:"supplies",kk:"[səˈplaɪz]",lv:1,wk:1,pos:[
 {p:"n. 名詞（複數）",zh:"用品、補給品",ex:"We are running low on office supplies.",exzh:"我們的辦公用品快用完了。"}],
 note:"作「用品」時恆用複數 supplies；單數 supply 指「供應（量）」。supply and demand（供需）、in short supply（供應短缺）、office supplies（辦公用品）。"},
{w:"duty",kk:"[ˈdutɪ]",lv:1,wk:1,pos:[
 {p:"n. 名詞",zh:"職責、任務",ex:"It is the receptionist's duty to greet visitors.",exzh:"接待訪客是櫃檯人員的職責。"},
 {p:"n. 名詞",zh:"關稅",ex:"All imported goods are subject to duty.",exzh:"所有進口商品都須課關稅。"}],
 note:"on duty（值班中）、off duty（下班、不值班）、duty-free（免稅的）。「職責」也可用 responsibility，但 duty 更強調份內該做的事。"},

/* ===== Week 2 人事招聘 ===== */
{w:"applicant",kk:"[ˈæpləkənt]",lv:1,wk:2,pos:[
 {p:"n. 名詞",zh:"申請人、應徵者",ex:"Only three applicants were invited for a second interview.",exzh:"只有三位應徵者獲邀參加第二次面試。"}],
 note:"字族：apply (v.) → application (n. 申請、申請書) → applicant (n. 申請人) → applicable (adj. 適用的)。Part 5 常考「選人還是選事」：applicant 是人，application 是申請書。"},
{w:"apply",kk:"[əˈplaɪ]",lv:1,wk:2,pos:[
 {p:"vi. 不及物動詞",zh:"申請（+ for）",ex:"She applied for the marketing position last week.",exzh:"她上週應徵了行銷職缺。"},
 {p:"vi. 不及物動詞",zh:"適用（+ to）",ex:"The discount does not apply to sale items.",exzh:"折扣不適用於特價品。"},
 {p:"vt. 及物動詞",zh:"塗抹、應用",ex:"Apply a thin layer of oil to the surface.",exzh:"在表面塗上一層薄油。"}],
 note:"介系詞是關鍵：apply for a job（應徵工作）、apply to a company（向公司申請）、apply to（適用於）。"},
{w:"résumé",kk:"[ˈrɛzʊˌme]",lv:1,wk:2,pos:[
 {p:"n. 名詞",zh:"履歷表",ex:"Attach your résumé and a cover letter to the email.",exzh:"請在郵件中附上履歷與求職信。"}],
 note:"美式用 résumé，英式用 CV（curriculum vitae）。常搭配 cover letter（求職信）、attach（附上）、update（更新）。"},
{w:"qualification",kk:"[ˌkwɑləfəˈkeʃən]",lv:2,wk:2,pos:[
 {p:"n. 名詞",zh:"資格、學經歷條件",ex:"Her qualifications far exceed the job requirements.",exzh:"她的資歷遠超過這份工作的要求。"}],
 note:"指「資格條件」時常用複數。字族：qualify (v. 使合格) → qualified (adj. 合格的) → qualification (n.)。be qualified for the position（勝任該職位）。"},
{w:"candidate",kk:"[ˈkændədet]",lv:2,wk:2,pos:[
 {p:"n. 名詞",zh:"候選人、人選",ex:"The committee narrowed the list down to two candidates.",exzh:"委員會把名單縮減到兩位人選。"}],
 note:"用於求職（應徵者）與選舉（候選人）兩種情境。the leading candidate（最有希望的人選）、a strong candidate（條件很好的人選）。"},
{w:"hire",kk:"[haɪr]",lv:1,wk:2,pos:[
 {p:"vt. 及物動詞",zh:"僱用",ex:"The firm plans to hire twenty new engineers this year.",exzh:"公司今年計畫僱用二十名新工程師。"},
 {p:"n. 名詞",zh:"新進員工",ex:"All new hires attend a three-day orientation.",exzh:"所有新進員工都要參加三天的職前訓練。"}],
 note:"hire（僱用人）↔ fire / lay off（解僱、裁員）。英式英語 hire 也可指「租用」（hire a car），美式則用 rent。"},
{w:"position",kk:"[pəˈzɪʃən]",lv:1,wk:2,pos:[
 {p:"n. 名詞",zh:"職位、職缺",ex:"He was promoted to a managerial position.",exzh:"他被升到管理職。"},
 {p:"n. 名詞",zh:"位置、立場",ex:"Please return the equipment to its original position.",exzh:"請把設備放回原位。"}],
 note:"同義字：post、opening、vacancy（職缺）。apply for a position、fill a position（補上職缺）、hold a position（擔任職位）。"},
{w:"reference",kk:"[ˈrɛfərəns]",lv:2,wk:2,pos:[
 {p:"n. 名詞",zh:"推薦人、推薦信",ex:"Please provide two professional references.",exzh:"請提供兩位專業推薦人。"},
 {p:"n. 名詞",zh:"參考、提及",ex:"Keep this manual for future reference.",exzh:"請保留本手冊以供日後參考。"}],
 note:"in reference to / with reference to（關於，商業書信常用）、reference number（參考編號、訂單號）。動詞 refer to（提及、參照）。"},
{w:"recruit",kk:"[rɪˈkrut]",lv:2,wk:2,pos:[
 {p:"vt. 及物動詞",zh:"招募、徵才",ex:"We are recruiting bilingual staff for the Taipei office.",exzh:"我們正在為台北辦公室招募雙語員工。"},
 {p:"n. 名詞",zh:"新成員",ex:"The recruits will begin training in March.",exzh:"新成員將於三月開始受訓。"}],
 note:"名詞 recruitment（招募作業）、recruiter（招募人員）。job fair（就業博覽會）、hiring process（招募流程）常一起出現。"},
{w:"experience",kk:"[ɪkˈspɪrɪəns]",lv:1,wk:2,pos:[
 {p:"n. 名詞（不可數）",zh:"經驗",ex:"The job requires at least five years of experience.",exzh:"這份工作需要至少五年經驗。"},
 {p:"n. 名詞（可數）",zh:"經歷、體驗",ex:"Studying abroad was a valuable experience.",exzh:"出國念書是一次寶貴的經歷。"},
 {p:"vt. 及物動詞",zh:"經歷、遭遇",ex:"The region experienced heavy rainfall last month.",exzh:"該地區上個月經歷了強降雨。"}],
 note:"「工作經驗」不可數，不加 s；「一次經歷」可數。experienced（adj. 有經驗的）↔ inexperienced。"},
{w:"vacancy",kk:"[ˈvekənsɪ]",lv:2,wk:2,pos:[
 {p:"n. 名詞",zh:"職缺、空房",ex:"There is a vacancy in the customer service team.",exzh:"客服團隊有一個職缺。"}],
 note:"商業情境指「職缺」，飯店情境指「空房」（No Vacancy = 客滿）。形容詞 vacant（空的、空缺的）。"},

/* ===== Week 3 會議與排程 ===== */
{w:"agenda",kk:"[əˈdʒɛndə]",lv:2,wk:3,pos:[
 {p:"n. 名詞",zh:"議程",ex:"The first item on the agenda is the budget review.",exzh:"議程的第一項是預算檢討。"}],
 note:"on the agenda（列在議程上）、item on the agenda（議程項目）。注意介系詞用 on，不是 in。"},
{w:"conference",kk:"[ˈkɑnfərəns]",lv:1,wk:3,pos:[
 {p:"n. 名詞",zh:"（大型）會議、研討會",ex:"She will give a keynote speech at the annual conference.",exzh:"她將在年會上發表專題演說。"}],
 note:"規模比較：meeting（一般會議）< conference（大型會議）；conference call（電話會議）、conference room（會議室）、press conference（記者會）。"},
{w:"postpone",kk:"[postˈpon]",lv:2,wk:3,pos:[
 {p:"vt. 及物動詞",zh:"延期、延後",ex:"The launch event has been postponed until next quarter.",exzh:"發表會已延到下一季。"}],
 note:"postpone 後面接動詞要用動名詞：postpone making a decision（✓）/ postpone to make（✗）。同義字 put off、delay、defer。"},
{w:"accommodate",kk:"[əˈkɑməˌdet]",lv:2,wk:3,pos:[
 {p:"vt. 及物動詞",zh:"容納",ex:"The hall can accommodate up to 300 guests.",exzh:"這個大廳最多可容納 300 位賓客。"},
 {p:"vt. 及物動詞",zh:"配合、滿足（需求）",ex:"We will do our best to accommodate your request.",exzh:"我們會盡力配合您的要求。"}],
 note:"多益高頻字，常與 up to + 數字連用。名詞 accommodation(s)（住宿、膳宿）。拼字兩個 c、兩個 m。"},
{w:"attendee",kk:"[əˌtɛnˈdi]",lv:2,wk:3,pos:[
 {p:"n. 名詞",zh:"與會者",ex:"Each attendee will receive a name badge at the door.",exzh:"每位與會者都會在門口領到名牌。"}],
 note:"attend（出席）+ -ee（人）。相關：participant（參與者）、audience（聽眾，集合名詞）、speaker（講者）、host（主辦人）。"},
{w:"reschedule",kk:"[riˈskɛdʒul]",lv:2,wk:3,pos:[
 {p:"vt. 及物動詞",zh:"重新安排時間",ex:"Could we reschedule the appointment for Thursday?",exzh:"我們可以把約改到週四嗎？"}],
 note:"字首 re-（再一次）+ schedule。多益聽力 Part 2、Part 3 改期情境必考，常與 conflict（衝堂）、come up（臨時有事）同時出現。"},
{w:"participate",kk:"[pɑrˈtɪsəˌpet]",lv:2,wk:3,pos:[
 {p:"vi. 不及物動詞",zh:"參與（+ in）",ex:"Over half of the staff participated in the survey.",exzh:"超過半數員工參與了這項問卷。"}],
 note:"是「不及物」動詞，一定要加 in：participate in the event（✓）/ participate the event（✗）。名詞 participation（參與）、participant（參與者）。"},
{w:"venue",kk:"[ˈvɛnju]",lv:2,wk:3,pos:[
 {p:"n. 名詞",zh:"場地、會場",ex:"The organizers are still looking for a larger venue.",exzh:"主辦單位還在尋找更大的場地。"}],
 note:"多益活動籌辦情境常見。change the venue（更換場地）、the venue for the concert（演唱會場地）。"},
{w:"confirm",kk:"[kənˈfɝm]",lv:1,wk:3,pos:[
 {p:"vt. 及物動詞",zh:"確認、證實",ex:"Please confirm your attendance by replying to this email.",exzh:"請回覆此信以確認您是否出席。"}],
 note:"名詞 confirmation（確認、確認信）。confirmation number（訂位／訂房代碼）是聽力常考細節。"},
{w:"brief",kk:"[brif]",lv:2,wk:3,pos:[
 {p:"adj. 形容詞",zh:"簡短的",ex:"He gave a brief summary of the project.",exzh:"他簡短摘要了專案內容。"},
 {p:"vt. 及物動詞",zh:"向…簡報",ex:"The director briefed the team on the new policy.",exzh:"主管向團隊簡報新政策。"}],
 note:"brief sb. on sth.（就某事向某人簡報）。副詞 briefly（簡短地）、名詞 briefing（簡報會）。注意別和 brief（n. 公事包 = briefcase）混淆。"},
{w:"adjourn",kk:"[əˈdʒɝn]",lv:3,wk:3,pos:[
 {p:"vt./vi. 動詞",zh:"休會、散會",ex:"The meeting was adjourned until two o'clock.",exzh:"會議休會到兩點。"}],
 note:"正式用字，多見於會議記錄（minutes）。adjourn the meeting（宣布散會）。注意 j 不發音規則：唸作 [əˈdʒɝn]。"},

/* ===== Week 4 公司與組織 ===== */
{w:"corporation",kk:"[ˌkɔrpəˈreʃən]",lv:2,wk:4,pos:[
 {p:"n. 名詞",zh:"公司、企業（法人）",ex:"The corporation reported record profits this year.",exzh:"該企業今年公布了創紀錄的獲利。"}],
 note:"形容詞 corporate（企業的）：corporate culture（企業文化）、corporate headquarters（企業總部）。多益閱讀中 corporate 幾乎都當形容詞用。"},
{w:"headquarters",kk:"[ˈhɛdˌkwɔrtɚz]",lv:2,wk:4,pos:[
 {p:"n. 名詞",zh:"總部",ex:"The company moved its headquarters to Singapore.",exzh:"公司把總部搬到新加坡。"}],
 note:"字尾恆有 s，但可當單數或複數：The headquarters is / are located in Tokyo. 縮寫 HQ。"},
{w:"branch",kk:"[bræntʃ]",lv:1,wk:4,pos:[
 {p:"n. 名詞",zh:"分公司、分行",ex:"Our bank has over fifty branches nationwide.",exzh:"本行在全國有超過五十家分行。"},
 {p:"n. 名詞",zh:"樹枝；分支",ex:"A branch fell onto the parking lot during the storm.",exzh:"暴風雨時有根樹枝掉到停車場。"}],
 note:"branch office（分公司）、branch manager（分行經理）。延伸 branch out（擴展業務、拓展領域）。"},
{w:"executive",kk:"[ɪɡˈzɛkjʊtɪv]",lv:2,wk:4,pos:[
 {p:"n. 名詞",zh:"主管、高階管理者",ex:"Several executives attended the shareholders' meeting.",exzh:"數位高階主管出席了股東會。"},
 {p:"adj. 形容詞",zh:"高級的、執行的",ex:"The executive suite is on the top floor.",exzh:"高級套房在頂樓。"}],
 note:"CEO = Chief Executive Officer（執行長）。executive assistant（執行秘書）、executive decision（高層決策）。"},
{w:"supervisor",kk:"[ˈsupɚˌvaɪzɚ]",lv:1,wk:4,pos:[
 {p:"n. 名詞",zh:"主管、督導",ex:"Report any safety issues to your immediate supervisor.",exzh:"任何安全問題請向你的直屬主管回報。"}],
 note:"immediate supervisor（直屬主管）。動詞 supervise（監督）、名詞 supervision（監督）：under the supervision of（在…監督之下）。"},
{w:"division",kk:"[dəˈvɪʒən]",lv:2,wk:4,pos:[
 {p:"n. 名詞",zh:"事業部、部門",ex:"The Asia-Pacific division accounts for 40% of sales.",exzh:"亞太事業部佔銷售額的四成。"},
 {p:"n. 名詞",zh:"劃分、分配",ex:"The division of labor improved efficiency.",exzh:"分工提升了效率。"}],
 note:"規模一般比 department 大：division（事業部）> department（部門）> team（團隊）。動詞 divide（劃分）。"},
{w:"founder",kk:"[ˈfaʊndɚ]",lv:2,wk:4,pos:[
 {p:"n. 名詞",zh:"創辦人",ex:"The founder stepped down after thirty years.",exzh:"創辦人在三十年後卸任。"}],
 note:"動詞三態注意：found（創立）- founded - founded，和 find（找到）- found - found 長得很像，多益愛考。The company was founded in 1990.（公司創立於 1990 年。）"},
{w:"merge",kk:"[mɝdʒ]",lv:2,wk:4,pos:[
 {p:"vt./vi. 動詞",zh:"合併",ex:"The two airlines merged to cut costs.",exzh:"兩家航空公司為了降低成本而合併。"}],
 note:"merge with（與…合併）。名詞 merger（併購案）：merger and acquisition（併購，簡稱 M&A）。"},
{w:"expand",kk:"[ɪkˈspænd]",lv:1,wk:4,pos:[
 {p:"vt./vi. 動詞",zh:"擴大、擴展",ex:"The chain plans to expand into Southeast Asia.",exzh:"這家連鎖店計畫擴展到東南亞。"}],
 note:"expand into + 市場／領域。名詞 expansion（擴張）、形容詞 extensive（廣泛的）。別和 expend（花費）、expense（費用）混淆。"},
{w:"establish",kk:"[əˈstæblɪʃ]",lv:2,wk:4,pos:[
 {p:"vt. 及物動詞",zh:"建立、創辦",ex:"The firm established a reputation for reliability.",exzh:"這家公司建立了可靠的聲譽。"}],
 note:"名詞 establishment（機構、建立）。well-established（歷史悠久的、穩固的）是多益閱讀常見形容詞。"},
{w:"subsidiary",kk:"[səbˈsɪdɪˌɛrɪ]",lv:3,wk:4,pos:[
 {p:"n. 名詞",zh:"子公司",ex:"The bank sold its insurance subsidiary last year.",exzh:"該銀行去年賣掉了旗下的保險子公司。"},
 {p:"adj. 形容詞",zh:"附屬的、次要的",ex:"These are subsidiary concerns compared with safety.",exzh:"和安全比起來這些都是次要考量。"}],
 note:"組織層級：parent company（母公司）→ subsidiary（子公司）→ affiliate（關係企業）→ branch（分公司）。"},

/* ===== Week 5 電話、郵件與通訊 ===== */
{w:"extension",kk:"[ɪkˈstɛnʃən]",lv:2,wk:5,pos:[
 {p:"n. 名詞",zh:"分機",ex:"You can reach me at extension 215.",exzh:"你可以打分機 215 找我。"},
 {p:"n. 名詞",zh:"延期、延長",ex:"They granted us a two-week extension.",exzh:"他們准許我們延長兩週。"}],
 note:"兩個意思都是多益常考。動詞 extend（延長、擴展）：extend the deadline、extend an invitation（發出邀請）。"},
{w:"reach",kk:"[ritʃ]",lv:1,wk:5,pos:[
 {p:"vt. 及物動詞",zh:"聯絡上（某人）",ex:"I couldn't reach her by phone, so I sent an email.",exzh:"我電話聯絡不上她，所以寄了封郵件。"},
 {p:"vt. 及物動詞",zh:"抵達、達到",ex:"Sales reached a record high in December.",exzh:"十二月的銷售額達到歷史新高。"}],
 note:"「聯絡」是多益聽力高頻義。reach an agreement（達成協議）、reach a decision（做出決定）、within reach（伸手可及）。"},
{w:"forward",kk:"[ˈfɔrwɚd]",lv:1,wk:5,pos:[
 {p:"vt. 及物動詞",zh:"轉寄、轉交",ex:"Could you forward the attachment to the whole team?",exzh:"可以麻煩你把附件轉寄給整個團隊嗎？"},
 {p:"adv. 副詞",zh:"向前",ex:"Please move forward to the front of the line.",exzh:"請往隊伍前方移動。"}],
 note:"look forward to + V-ing（期待，to 是介系詞！）是多益超高頻陷阱：look forward to hearing from you（✓）/ to hear（✗）。"},
{w:"attachment",kk:"[əˈtætʃmənt]",lv:1,wk:5,pos:[
 {p:"n. 名詞",zh:"附件",ex:"The attachment did not open properly.",exzh:"附件無法正常開啟。"}],
 note:"動詞 attach（附上）：Please find the report attached.（報告請見附件。）同義表達 enclosed（紙本隨函附上）。"},
{w:"inquiry",kk:"[ɪnˈkwaɪrɪ]",lv:2,wk:5,pos:[
 {p:"n. 名詞",zh:"詢問、查詢",ex:"Thank you for your inquiry about our services.",exzh:"感謝您來信詢問我們的服務。"}],
 note:"商業書信開頭常用。動詞 inquire about（詢問某事）。拼法 inquiry（美）/ enquiry（英）兩者皆可。"},
{w:"correspondence",kk:"[ˌkɔrəˈspɑndəns]",lv:3,wk:5,pos:[
 {p:"n. 名詞",zh:"（往來）信件、通信",ex:"All correspondence should be kept for five years.",exzh:"所有往來信件都應保存五年。"}],
 note:"不可數名詞。動詞 correspond with sb.（與某人通信）、correspond to sth.（與…相符）。名詞 correspondent（通訊記者）。"},
{w:"recipient",kk:"[rɪˈsɪpɪənt]",lv:3,wk:5,pos:[
 {p:"n. 名詞",zh:"收件人、接受者",ex:"The recipient's address was incomplete.",exzh:"收件人的地址不完整。"}],
 note:"receive（收到）的名詞之一。award recipient（獲獎者）。寄件人是 sender。"},
{w:"urgent",kk:"[ˈɝdʒənt]",lv:1,wk:5,pos:[
 {p:"adj. 形容詞",zh:"緊急的",ex:"This is an urgent matter that needs your approval today.",exzh:"這是件急事，今天就需要您核准。"}],
 note:"副詞 urgently、名詞 urgency（急迫性）。a matter of urgency（緊急事項）。"},
{w:"enclose",kk:"[ɪnˈkloz]",lv:2,wk:5,pos:[
 {p:"vt. 及物動詞",zh:"隨函附上；圍住",ex:"Please find enclosed a copy of the invoice.",exzh:"隨函附上發票副本一份。"}],
 note:"紙本信用 enclose，電子郵件用 attach。名詞 enclosure（附件）。Enclosed please find…是商業書信固定句型。"},
{w:"voicemail",kk:"[ˈvɔɪsˌmel]",lv:1,wk:5,pos:[
 {p:"n. 名詞",zh:"語音信箱（留言）",ex:"I left a voicemail, but she hasn't called back.",exzh:"我留了語音留言，但她還沒回電。"}],
 note:"多益 Part 4 常見獨白形式。leave a message（留言）、call back / return a call（回電）、be on another line（正在通話中）。"},
{w:"follow up",kk:"[ˈfɑlo ʌp]",lv:2,wk:5,pos:[
 {p:"phr. v. 片語動詞",zh:"後續追蹤",ex:"I'll follow up with the supplier next week.",exzh:"我下週會再跟供應商追蹤進度。"}],
 note:"follow up on sth.（追蹤某事）、follow up with sb.（和某人後續聯絡）。名詞寫成 follow-up：a follow-up email（後續追蹤信）。"},

/* ===== Week 6 訂單與採購 ===== */
{w:"invoice",kk:"[ˈɪnvɔɪs]",lv:2,wk:6,pos:[
 {p:"n. 名詞",zh:"發票、請款單",ex:"The invoice is due within thirty days.",exzh:"這張請款單三十天內到期。"},
 {p:"vt. 及物動詞",zh:"開立請款單給",ex:"We will invoice you at the end of the month.",exzh:"我們會在月底向您請款。"}],
 note:"invoice（賣方開給買方的請款單）vs. receipt（付款後的收據）。常見：outstanding invoice（未付款項）、issue an invoice（開立發票）。"},
{w:"purchase",kk:"[ˈpɝtʃəs]",lv:1,wk:6,pos:[
 {p:"vt. 及物動詞",zh:"購買",ex:"Tickets purchased online are nonrefundable.",exzh:"線上購買的票券不可退款。"},
 {p:"n. 名詞",zh:"購買、購買的物品",ex:"Keep your receipt as proof of purchase.",exzh:"請保留收據作為購買證明。"}],
 note:"比 buy 正式，多益商業文件幾乎都用 purchase。purchase order（訂購單，簡稱 PO）、proof of purchase（購買證明）。"},
{w:"supplier",kk:"[səˈplaɪɚ]",lv:1,wk:6,pos:[
 {p:"n. 名詞",zh:"供應商",ex:"We switched suppliers to reduce material costs.",exzh:"我們更換供應商以降低原料成本。"}],
 note:"字族：supply (v./n.) → supplier (n. 供應商) → supplies (n. 用品)。同義字 vendor、distributor（經銷商）。"},
{w:"quantity",kk:"[ˈkwɑntətɪ]",lv:1,wk:6,pos:[
 {p:"n. 名詞",zh:"數量",ex:"Please specify the quantity on the order form.",exzh:"請在訂購單上註明數量。"}],
 note:"quantity（數量）vs. quality（品質），拼字與發音都要分清楚。a large quantity of + 名詞（大量的…）。"},
{w:"estimate",kk:"[ˈɛstəmɪt] n. / [ˈɛstəˌmet] v.",lv:2,wk:6,pos:[
 {p:"n. 名詞",zh:"估價單、估計",ex:"The contractor sent us a written estimate.",exzh:"承包商寄來了書面估價單。"},
 {p:"vt. 及物動詞",zh:"估計",ex:"Costs are estimated at two million dollars.",exzh:"成本估計為兩百萬美元。"}],
 note:"名詞與動詞發音不同（字尾 -mate 名詞唸 [mɪt]、動詞唸 [met]），是多益聽力愛考的重音／母音差異字。同類：graduate、separate、moderate。"},
{w:"vendor",kk:"[ˈvɛndɚ]",lv:2,wk:6,pos:[
 {p:"n. 名詞",zh:"廠商、攤販",ex:"The event will feature over fifty food vendors.",exzh:"這場活動將有超過五十家餐飲攤商參與。"}],
 note:"在 B2B 文件中 vendor ≈ supplier（供應廠商）；在生活情境中指「小販、攤商」。street vendor（街頭攤販）。"},
{w:"discount",kk:"[ˈdɪskaʊnt]",lv:1,wk:6,pos:[
 {p:"n. 名詞",zh:"折扣",ex:"Members receive a 15 percent discount on all items.",exzh:"會員全品項享有八五折。"},
 {p:"vt. 及物動詞",zh:"打折；不予考慮",ex:"All winter coats have been discounted.",exzh:"所有冬季外套都已降價。"}],
 note:"at a discount（以折扣價）、offer a discount（提供折扣）。中文「八五折」英文說 a 15% discount（折掉 15%），多益常考這種換算。"},
{w:"receipt",kk:"[rɪˈsit]",lv:1,wk:6,pos:[
 {p:"n. 名詞",zh:"收據",ex:"Returns require the original receipt.",exzh:"退貨需附原始收據。"}],
 note:"p 不發音，唸 [rɪˈsit]。片語 upon receipt of（一收到…就…）是商業書信高頻用法。"},
{w:"bulk",kk:"[bʌlk]",lv:2,wk:6,pos:[
 {p:"n. 名詞",zh:"大量、大部分",ex:"Buying in bulk lowers the unit price.",exzh:"大量採購可降低單價。"},
 {p:"adj. 形容詞",zh:"大批的",ex:"We offer special rates for bulk orders.",exzh:"大量訂購可享特別價格。"}],
 note:"in bulk（大量地、散裝地）、bulk order / bulk purchase（大宗訂購）、the bulk of（…的大部分）。"},
{w:"procurement",kk:"[prəˈkjʊrmənt]",lv:3,wk:6,pos:[
 {p:"n. 名詞",zh:"採購（作業）",ex:"The procurement process takes about four weeks.",exzh:"採購流程大約需要四週。"}],
 note:"正式商業用字，常見於流程文件。動詞 procure（取得、採購）。procurement department（採購部）。"},
{w:"specify",kk:"[ˈspɛsəˌfaɪ]",lv:2,wk:6,pos:[
 {p:"vt. 及物動詞",zh:"明確指出、註明",ex:"Please specify your preferred delivery date.",exzh:"請註明您希望的到貨日期。"}],
 note:"字族：specify (v.) → specific (adj. 特定的) → specification(s) (n. 規格) → specifically (adv. 特別地)。unless otherwise specified（除非另有註明）。"},

/* ===== Week 7 出貨與物流 ===== */
{w:"shipment",kk:"[ˈʃɪpmənt]",lv:1,wk:7,pos:[
 {p:"n. 名詞",zh:"貨運、出貨（的貨物）",ex:"The shipment will arrive on Tuesday morning.",exzh:"這批貨會在週二早上抵達。"}],
 note:"ship 當動詞是「運送」（不限船運）：The order was shipped yesterday. 名詞另有 shipping（運費、運送作業）：shipping and handling（運費與處理費）。"},
{w:"warehouse",kk:"[ˈwɛrˌhaʊs]",lv:1,wk:7,pos:[
 {p:"n. 名詞",zh:"倉庫",ex:"The items are still sitting in the warehouse.",exzh:"那些商品還放在倉庫裡。"}],
 note:"多益工廠／物流情境常見。相關字：loading dock（裝卸區）、forklift（堆高機）、pallet（棧板）、stock（庫存）。"},
{w:"inventory",kk:"[ˈɪnvənˌtɔrɪ]",lv:2,wk:7,pos:[
 {p:"n. 名詞",zh:"庫存、存貨清單",ex:"We take inventory at the end of every quarter.",exzh:"我們每季末都會盤點庫存。"}],
 note:"take inventory（盤點）、inventory level（庫存水位）。美式用 inventory，英式用 stock。out of stock（缺貨）、in stock（有庫存）。"},
{w:"freight",kk:"[fret]",lv:2,wk:7,pos:[
 {p:"n. 名詞",zh:"貨物、貨運（費）",ex:"Freight charges are not included in the quote.",exzh:"報價未含運費。"}],
 note:"發音特別：ei 唸 [e]，同類有 eight、weight、neighbor。freight forwarder（貨運承攬業者）、air freight（空運）。"},
{w:"carrier",kk:"[ˈkærɪɚ]",lv:2,wk:7,pos:[
 {p:"n. 名詞",zh:"運輸業者、航空公司",ex:"The carrier lost one of the packages.",exzh:"運輸業者遺失了其中一個包裹。"}],
 note:"物流指「貨運公司」，航空業指「航空公司」（a low-cost carrier 廉價航空）。電信業則指「電信業者」。"},
{w:"distribute",kk:"[dɪˈstrɪbjut]",lv:2,wk:7,pos:[
 {p:"vt. 及物動詞",zh:"配送、分發",ex:"Handouts will be distributed before the session begins.",exzh:"講義會在議程開始前發放。"}],
 note:"名詞 distribution（配銷、分配）、distributor（經銷商）。distribution center（物流中心）是多益常見地點。"},
{w:"delay",kk:"[dɪˈle]",lv:1,wk:7,pos:[
 {p:"n. 名詞",zh:"延誤",ex:"Passengers were informed of a two-hour delay.",exzh:"旅客被告知將延誤兩小時。"},
 {p:"vt. 及物動詞",zh:"延誤、耽擱",ex:"Bad weather delayed the shipment.",exzh:"壞天氣耽誤了出貨。"}],
 note:"be delayed（被延誤）是聽力高頻被動用法。without delay（立刻）、due to a delay in…（由於…延誤）。"},
{w:"damaged",kk:"[ˈdæmɪdʒd]",lv:1,wk:7,pos:[
 {p:"adj. 形容詞",zh:"損壞的",ex:"Please return any damaged goods within seven days.",exzh:"損壞商品請於七天內退回。"}],
 note:"名詞 damage（損害，不可數）：do damage to（對…造成損害）。damages（複數）則指「賠償金」，意思完全不同，多益閱讀會考。"},
{w:"track",kk:"[træk]",lv:1,wk:7,pos:[
 {p:"vt. 及物動詞",zh:"追蹤",ex:"You can track your parcel with this number.",exzh:"你可以用這組號碼追蹤包裹。"},
 {p:"n. 名詞",zh:"軌道、跑道",ex:"The train departs from track 4.",exzh:"列車從第四月台發車。"}],
 note:"tracking number（追蹤碼）是聽力與閱讀常考細節。keep track of（掌握…的進度）↔ lose track of（失去…的掌握）。"},
{w:"courier",kk:"[ˈkʊrɪɚ]",lv:2,wk:7,pos:[
 {p:"n. 名詞",zh:"快遞（業者／人員）",ex:"The documents were sent by courier.",exzh:"文件以快遞寄出。"}],
 note:"by courier（以快遞方式）。相關：overnight delivery（隔夜送達）、express mail（快捷郵件）、registered mail（掛號信）。"},
{w:"expedite",kk:"[ˈɛkspəˌdaɪt]",lv:3,wk:7,pos:[
 {p:"vt. 及物動詞",zh:"加速處理、加快",ex:"We paid extra to expedite the shipment.",exzh:"我們多付費用以加快出貨。"}],
 note:"正式用字，多益閱讀 Part 7 常出現於客訴回覆信。expedite the process（加速流程）。同義 speed up、accelerate。"},

/* ===== Week 8 客戶服務 ===== */
{w:"complaint",kk:"[kəmˈplent]",lv:1,wk:8,pos:[
 {p:"n. 名詞",zh:"抱怨、投訴",ex:"We have received several complaints about the noise.",exzh:"我們收到好幾件關於噪音的投訴。"}],
 note:"動詞 complain about / of（抱怨某事）、complain to sb.（向某人抱怨）。file / lodge a complaint（提出申訴）。"},
{w:"refund",kk:"[ˈriˌfʌnd] n. / [rɪˈfʌnd] v.",lv:1,wk:8,pos:[
 {p:"n. 名詞",zh:"退款",ex:"You are entitled to a full refund.",exzh:"您有權獲得全額退款。"},
 {p:"vt. 及物動詞",zh:"退還（款項）",ex:"We will refund the difference to your credit card.",exzh:"我們會把差額退回您的信用卡。"}],
 note:"名詞重音在前、動詞重音在後（名前動後規則）。full refund（全額退款）、nonrefundable（不可退款的）、issue a refund（辦理退款）。"},
{w:"warranty",kk:"[ˈwɔrəntɪ]",lv:2,wk:8,pos:[
 {p:"n. 名詞",zh:"保固（書）",ex:"The laptop comes with a two-year warranty.",exzh:"這台筆電附兩年保固。"}],
 note:"under warranty（在保固期內）、extended warranty（延長保固）、warranty expires（保固到期）。同義 guarantee。"},
{w:"defective",kk:"[dɪˈfɛktɪv]",lv:2,wk:8,pos:[
 {p:"adj. 形容詞",zh:"有瑕疵的",ex:"Defective units will be replaced free of charge.",exzh:"瑕疵品將免費更換。"}],
 note:"名詞 defect（瑕疵）。相關：faulty（故障的）、malfunction（故障，v./n.）、flaw（缺陷）。free of charge（免費）常一起出現。"},
{w:"resolve",kk:"[rɪˈzɑlv]",lv:2,wk:8,pos:[
 {p:"vt. 及物動詞",zh:"解決",ex:"The issue was resolved within 24 hours.",exzh:"問題在 24 小時內獲得解決。"},
 {p:"vt. 及物動詞",zh:"決心（+ to V）",ex:"She resolved to improve her English this year.",exzh:"她決心今年要把英文學好。"}],
 note:"名詞 resolution（解決方案；決心；決議）。New Year's resolution（新年新希望）。"},
{w:"apologize",kk:"[əˈpɑləˌdʒaɪz]",lv:1,wk:8,pos:[
 {p:"vi. 不及物動詞",zh:"道歉",ex:"We apologize for any inconvenience caused.",exzh:"造成任何不便，我們深感抱歉。"}],
 note:"apologize to sb. for sth.（為某事向某人道歉）。名詞 apology。We apologize for any inconvenience. 是多益客服信固定句。"},
{w:"satisfaction",kk:"[ˌsætɪsˈfækʃən]",lv:2,wk:8,pos:[
 {p:"n. 名詞",zh:"滿意",ex:"Customer satisfaction has risen for three years.",exzh:"客戶滿意度已連續三年上升。"}],
 note:"字族：satisfy (v.) → satisfied (adj. 人感到滿意) → satisfying / satisfactory (adj. 令人滿意的) → satisfaction (n.)。be satisfied with（對…滿意）。"},
{w:"exchange",kk:"[ɪksˈtʃendʒ]",lv:1,wk:8,pos:[
 {p:"vt. 及物動詞",zh:"更換、交換",ex:"Can I exchange this shirt for a larger size?",exzh:"我可以把這件襯衫換成大一號的嗎？"},
 {p:"n. 名詞",zh:"交換；匯兌",ex:"Check today's exchange rate before you travel.",exzh:"出發前請查今天的匯率。"}],
 note:"exchange A for B（用 A 換 B）。in exchange for（作為…的交換）、exchange rate（匯率）、stock exchange（證券交易所）。"},
{w:"policy",kk:"[ˈpɑləsɪ]",lv:1,wk:8,pos:[
 {p:"n. 名詞",zh:"政策、規定",ex:"Our return policy allows exchanges within 30 days.",exzh:"我們的退貨規定允許 30 天內更換。"},
 {p:"n. 名詞",zh:"保單",ex:"The insurance policy covers water damage.",exzh:"這張保單涵蓋水損。"}],
 note:"return policy（退換貨規定）、company policy（公司規定）、insurance policy（保險單）。別和 politics（政治）混淆。"},
{w:"inconvenience",kk:"[ˌɪnkənˈvinjəns]",lv:2,wk:8,pos:[
 {p:"n. 名詞",zh:"不便",ex:"We regret the inconvenience caused by the delay.",exzh:"對延誤造成的不便我們深感遺憾。"},
 {p:"vt. 及物動詞",zh:"造成不便",ex:"We hope the closure will not inconvenience you.",exzh:"希望停業不會對您造成不便。"}],
 note:"客服道歉信三件套：We apologize for… / We regret… / Thank you for your patience and understanding.。形容詞 inconvenient。"},
{w:"courteous",kk:"[ˈkɝtɪəs]",lv:3,wk:8,pos:[
 {p:"adj. 形容詞",zh:"有禮貌的、客氣的",ex:"The staff were praised for being courteous and efficient.",exzh:"員工因親切有禮且有效率而受到稱讚。"}],
 note:"名詞 courtesy（禮貌、優待）：courtesy shuttle（免費接駁車）、as a courtesy（基於禮貌、免費招待）。多益飯店／服務業情境常見。"}
];
