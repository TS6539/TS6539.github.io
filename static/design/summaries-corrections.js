/* Corrections to summaries.js, checked against the articles in January 2027.
   Each entry replaces only the fields it names. "hide" leaves out one figure: Figure 1 of the ICQE chapter is cut off halfway down. Delete "hide": 0 when a full picture is in place. summaries.js itself stays as it is on the site, with its full-size pictures.
   To make these permanent, copy the values into summaries.js and delete this file together with its name in site.js. */
window.TH_FIX = {
"icqe-2026-genai-writing": {"hide": 0,
  "zh": {"slips": [["思路与推理支持", "语言支持", "内容生成", "来源文本解读", "评估与反馈"], ["改写 AI 的输出", "照原样接受", "没有人把 AI 的输出与原文核对!"], ["修改与润色", "移入写作", "代替写作", "整合来源", "组间差异：d = 2.53!"]], "find": "没有人核对。", "tags": [["功能性使用", "5"], ["如何处理 AI 的输出", "2"], ["与写作的关系", "4"]]},
  "ja": {"slips": [["アイデアと論の支援", "言語面の支援", "内容の生成", "資料の解釈", "評価とフィードバック"], ["AIの出力を書き換える", "そのまま受け入れる", "AIの出力を資料と照合した例は0件!"], ["修正と推敲", "文章に取り込む", "執筆の代わりにする", "資料の統合", "群間の差：d = 2.53!"]], "tags": [["GenAIの機能的な使用", "5"], ["出力への関わり方", "2"], ["執筆との関係", "4"]]}
},
"last-to-get-a-bit-ets-2026": {
  "en": {"slips": [["Awareness deficit", "Skepticism", "Perceived usefulness", "Perception change", "From 3 positive to 8 positive!"], ["Academic support", "Career development", "Behavior change", "Limited understanding", "7 of 10 had never used GenAI!"], ["Digital literacy barrier", "Cost concerns", "Ethical concerns", "Mindset", "8 of 10 ended as frequent users!"]], "find": "They were reluctant at first. By the end, most saw how it could help and used it often.", "note": "Ten pre-service teachers in northwest Mississippi, three rounds of interviews in one semester. They named a lack of resources and digital literacy as the main obstacles."},
  "zh": {"slips": [["缺乏了解", "怀疑", "感知有用性", "看法的转变", "持正面态度者从 3 人增至 8 人!"], ["学业支持", "职业发展", "行为改变", "理解有限", "10 人中有 7 人从未用过 GenAI!"], ["数字素养障碍", "费用顾虑", "伦理顾虑", "思维方式", "10 人中有 8 人最终经常使用!"]], "find": "他们起初有所抗拒。到学期末，多数人看到了它的用处，并经常使用。", "note": "密西西比州西北部的十名职前教师，一个学期内接受了三轮访谈。他们提到的主要障碍是缺乏资源和数字素养。"},
  "ja": {"tags": [["認識", "9"], ["利用経験", "6"], ["課題", "6"], ["提案", "3"]], "slips": [["認知の不足", "懐疑", "有用性の認識", "認識の変化", "肯定的な学生は3人から8人へ!"], ["学業の支援", "キャリア開発", "行動の変化", "限られた理解", "10人中7人はGenAIを使ったことがなかった!"], ["デジタルリテラシーの壁", "費用への懸念", "倫理的な懸念", "マインドセット", "10人中8人が頻繁に使うようになった!"]], "find": "はじめは消極的だったが、学期の終わりには多くの学生が有用性を認め、頻繁に使うようになった。", "note": "ミシシッピ州北西部の教員志望学生10名に、1学期のあいだに3回インタビューした。主な障壁として挙がったのは、リソースとデジタルリテラシーの不足だった。"}
},
"genai-academia-autoethnography-2025": {"doi": "10.46743/2160-3715/2025.7532",
  "zh": {"slips": [["语言障碍", "好奇心", "学术创新"], ["校对与润色", "数据分析", "文献综述", "教学设计"], ["“伟大的均衡器”", "过度依赖", "幻觉", "对抄袭的担忧"]]},
  "ja": {"slips": [["言語の壁", "好奇心", "学術的な革新"], ["校正と推敲", "データ分析", "文献レビュー", "授業設計"], ["「偉大な平等化装置」", "過度な依存", "ハルシネーション", "剽窃への懸念"]], "note": "4人の研究者（英語非母語話者2名、母語話者2名）が、自身の生成AIの利用について記述し、技術受容モデルを用いて分析した。"}
},
"spontaneous-genai-cet-2025": {
  "en": {"tags": [["Self-efficacy items", "15"], ["Motivation items", "20"], ["GenAI acceptance items", "20"], ["Questions in total", "63"]], "slips": [["Perceived usefulness", "Ease of use", "Behavioral intention", "Use vs predicted score: p = .913!"], ["Higher intrinsic motivation, less use", "Younger students used it more", "Listening self-efficacy lowest", "ENA, 4 users vs 4 non-users: d = 3.10!"]], "find": "Students who found GenAI useful and easy used it more. More use did not go with higher predicted scores or self-efficacy."},
  "zh": {"head": "这份 63 题问卷的构成（表3）", "tags": [["自我效能感题项", "15"], ["动机题项", "20"], ["GenAI 接受度题项", "20"], ["题目总数", "63"]], "slips": [["感知有用性", "易用性", "行为意向", "使用频率与预测分数：p = .913!"], ["内在动机越强，使用越少", "年龄越小，使用越多", "听力自我效能感最低", "ENA，4 名使用者与 4 名非使用者：d = 3.10!"]], "find": "觉得 GenAI 有用、易用的学生用得更多。但用得更多，并不伴随更高的预测分数或自我效能感。"},
  "ja": {"head": "63問のアンケートの内訳（表3）", "tags": [["自己効力感の項目", "15"], ["動機づけの項目", "20"], ["GenAI受容の項目", "20"], ["質問の総数", "63"]], "slips": [["有用性の認識", "使いやすさ", "行動意図", "使用頻度と予測得点：p = .913!"], ["内発的動機づけが高いほど使用は少ない", "若い学生ほどよく使う", "リスニングの自己効力感が最も低い", "ENA、使用者4名と非使用者4名：d = 3.10!"]], "find": "GenAIを役に立ち、使いやすいと感じる学生ほどよく使っていた。ただし使用の多さは、予測得点や自己効力感の高さとは結びつかなかった。"}
},
"aera-2025-last-to-get-a-bit": {"doi": "10.3102/2181850",
  "en": {"find": "They began unfamiliar with GenAI and hesitant to use it. By the end, they saw its academic and professional benefits."},
  "zh": {"find": "他们起初对 GenAI 感到陌生，也不太愿意使用。到学期末，他们看到了它在学业和职业上的好处。", "slips": [["理解有限或不了解", "需要支持", "感知到的负面影响", "ENA 前后变化：d = 2.91!"], ["感知到的益处", "学业用途", "更多的理解", "10 人中有 5 人从未听说过 GenAI!"], ["职业用途", "伦理顾虑", "没有困难"]], "figs": ["图1 · ENA 图，前测与后测", "附录 C · ENA 差值图"]},
  "ja": {"find": "はじめはGenAIになじみがなく、使うことにもためらいがあった。学期の終わりには、学業と仕事の両面での利点を認めるようになった。"}
},
"redefining-searching-systematic-reviews-2025": {
  "en": {"tags": [["Reviews compared", "16"], ["Database searches, all reviews together", "276"], ["Records from traditional databases", "136,227"], ["Records from Google Scholar", "50,793"], ["Articles included across the reviews", "1,116"]], "slips": [["Virtual humans", "Multiethnic mental health", "Video game leadership", "100% of included articles found in Scholar!"], ["Fewer differences between databases", "Less precise searches", "Limits on downloading", "70,011 duplicates to remove (Table 1)!"]], "find": "Every article that the 16 reviews included could be found in Google Scholar.", "note": "Sixteen non-medical reviews, seven of them published. Traditional databases gave 136,227 records and advanced Scholar searches gave 50,793. Both led to the same 1,116 articles."},
  "zh": {"tags": [["对比的综述", "16"], ["各综述数据库检索次数合计", "276"], ["传统数据库检得记录", "136,227"], ["Google Scholar 检得记录", "50,793"], ["各综述纳入文章合计", "1,116"]], "slips": [["虚拟人", "多族裔心理健康", "电子游戏与领导力", "纳入的文章 100% 可在 Scholar 中找到!"], ["减少数据库之间的差异", "检索不够精确", "下载受限", "需去除 70,011 条重复记录（表1）!"]], "find": "这 16 篇综述最终纳入的每一篇文章，都能在 Google Scholar 中找到。", "note": "16 篇非医学类综述，其中 7 篇已发表。传统数据库检得 136,227 条记录，Scholar 高级检索检得 50,793 条，两者都覆盖了同样的 1,116 篇文章。", "figs": ["图1 · 医学与非医学系统综述的数量", "表1 · 16 篇综述的检索结果", "图3 · Google Scholar 高级检索"], "head": "逐项对比（表1）"},
  "ja": {"head": "検索結果の比較（表1）", "tags": [["比較したレビュー", "16"], ["全レビューのデータベース検索の合計", "276"], ["従来のデータベースの記録", "136,227"], ["Google Scholarの記録", "50,793"], ["全レビューの採用論文", "1,116"]], "slips": [["バーチャルヒューマン", "多民族のメンタルヘルス", "ビデオゲームとリーダーシップ", "採用論文の100％がScholarで見つかった!"], ["データベース間の差が減る", "検索の精度は低い", "ダウンロードに制限", "重複70,011件の除去が必要（表1）!"]], "find": "16件のレビューが採用した論文は、すべてGoogle Scholarで見つかった。", "note": "医学以外のレビュー16件（うち7件は出版済み）。従来のデータベースでは136,227件、Scholarの詳細検索では50,793件の記録が得られ、どちらも同じ1,116編を含んでいた。", "figs": ["図1・システマティックレビューの件数（医学と非医学）", "表1・16件のレビューの検索結果", "図3・Google Scholarの詳細検索"]}
},
"strategies-doctoral-students-icqe-2024": {
  "zh": {"head": "九名博士生的学科与所在国家（表1）", "note": "九名博士生（社会科学六名，STEM 三名；五名在美国，四名在中国）接受访谈，并以认知网络分析（ENA）建模。", "figs": ["图1 · STEM（a）与社会科学（b）的学生，下方为差值图", "图2 · 中国（a）与美国（b）的学生，下方为差值图"]},
  "ja": {"head": "博士課程学生9名の分野と所在国（表1）", "figs": ["図1・STEM（a）と社会科学（b）の学生、下段は差分モデル", "図2・中国（a）と米国（b）の学生、下段は差分モデル"]}
},
"unlocking-potential-gamification-2024": {"by": ["", ", Jade G. Winn, Qiang Qiang"],
  "en": {"slips": [["Points, badges, leaderboards", "Escape rooms", "Business simulations", "Serious games"], ["Gamified lectures", "Workshops", "Game-based learning", "Role-playing games"], ["12 of 23 give no operational definition!", "78 full texts excluded for missing the gamification-and-leadership focus!"]], "find": "Gamification looks promising for leadership training, but the field still does not agree on what gamification is.", "note": "23 articles from 1,851 records. Fourteen are theoretical, and 12 give no operational definition of the key term."},
  "zh": {"slips": [["积分、徽章、排行榜", "密室逃脱", "商业模拟", "严肃游戏"], ["游戏化讲座", "工作坊", "基于游戏的学习", "角色扮演游戏"], ["23 篇中有 12 篇没有给出操作性定义!", "78 篇全文因不同时涉及游戏化与领导力而被排除!"]], "find": "游戏化在领导力培训中看起来很有前景，但学界对什么是游戏化仍未达成共识。", "note": "从 1,851 条记录中选出 23 篇文章。其中 14 篇为理论研究，12 篇没有给出核心术语的操作性定义。"},
  "ja": {"tags": [["特定された記録", "1,851"], ["スクリーニングした抄録", "1,085"], ["評価した全文", "120"], ["採用した研究", "23"]], "find": "ゲーミフィケーションはリーダーシップ研修に有望だが、それが何を指すかについては、まだ合意がない。", "note": "1,851件の記録から23編を採用した。14編は理論研究で、12編は操作的定義を示していない。"}
},
"ila-2024-sustainability-business-education": {
  "zh": {"tags": [["质性研究", "42"], ["理论研究", "23"], ["混合方法", "8"], ["量化研究", "7"]], "figs": ["图1 · PRISMA 流程图", "图1 · 各年发表数量", "图2 · 理论框架的使用比例"]},
  "ja": {"tags": [["質的研究", "42"], ["理論研究", "23"], ["混合研究法", "8"], ["量的研究", "7"]], "slips": [["体験型学習", "SDGsの統合", "シミュレーションとゲーム"], ["学生の学習成果を測定したのは80件中20件のみ!", "スキルの向上", "意識"], ["最多は2021年の17件!", "教え方に焦点：研究の55％"]]}
},
"leadership-styles-virtual-teams-wam-2024": {
  "zh": {"tags": [["变革型", "23"], ["交易型", "15"], ["共享型", "7"], ["放任型", "4"], ["涌现型", "3"]]},
  "ja": {"tags": [["変革型", "23"], ["交流型", "15"], ["共有型", "7"], ["放任型", "4"], ["創発型", "3"]], "slips": [["信頼", "テクノロジーの活用", "感情知能", "コミュニケーション"], ["17のデータベースから226件の記録!", "39件の研究を採用!"], ["万能のスタイルはない", "適応力", "状況に応じた対応"]]}
},
"hice-2024-unpacking-success-moocs": {
  "en": {"find": "Instructor presence, course design, motivation, and digital literacy stand out as the key determinants of success in a MOOC."},
  "zh": {"tags": [["检得记录", "607"], ["去重后筛选", "434"], ["评估全文", "54"], ["纳入研究", "29"]], "slips": [["教师临场感", "课程设计", "学习动机", "数字素养"], ["超过 90% 的学习者没有完成 MOOC!", "一门课有 12,000 人注册，535 人完成!"], ["参与度低", "时间限制", "个性化课程设计", "学习分析"]], "find": "教师临场感、课程设计、学习动机和数字素养，是 MOOC 成功的关键因素。"},
  "ja": {"tags": [["特定された記録", "607"], ["重複除去後のスクリーニング", "434"], ["評価した全文", "54"], ["採用した研究", "29"]], "slips": [["教員の存在感", "コース設計", "学習動機", "デジタルリテラシー"], ["90％以上の学習者がMOOCを修了しない!", "ある講座では登録12,000人、修了535人!"], ["低いエンゲージメント", "時間の制約", "個別化されたコース設計", "ラーニング・アナリティクス"]], "find": "教員の存在感、コース設計、学習動機、デジタルリテラシーが、MOOCの成否を左右する主な要因として挙がった。", "note": "PRISMAに基づくシステマティックレビュー。607件の記録から、2012年から2023年に発表された29件を採用した。"}
},
"video-games-leadership-skills-2024": {"doi": "10.57229/2834-2267.1038",
  "en": {"slips": [["Organizing", "Collaborating", "Conflict resolution", "Persuasion"], ["Decision-making", "Motivating others", "Negotiation"], ["Players who felt a deeper connection with online friends (Yee, 2006)", "53.3% of female players, 39.4% of male players!"]], "find": "Games and simulations could help people develop leadership skills, but the evidence is still thin.", "note": "A scoping review. Players report practicing conflict resolution, persuasion, and leading others in online games. Studies of leadership are far fewer than studies of education, and adult players have hardly been studied."},
  "zh": {"slips": [["组织", "协作", "解决冲突", "说服"], ["决策", "激励他人", "谈判"], ["感到与网友联系更深的玩家（Yee, 2006）", "女性玩家 53.3%，男性玩家 39.4%!"]], "find": "游戏和模拟或许有助于培养领导能力，但目前的证据仍然不足。", "note": "一项范围综述。玩家自述在网络游戏中练习了解决冲突、说服和带领他人。与教育相比，关于领导力的研究少得多，成年玩家也很少被研究。"},
  "ja": {"slips": [["組織する", "協力する", "対立の解決", "説得"], ["意思決定", "他者を動機づける", "交渉"], ["オンラインの友人とより深いつながりを感じた人（Yee, 2006）", "女性プレイヤーの53.3％、男性プレイヤーの39.4％!"]], "find": "ゲームやシミュレーションはリーダーシップの育成に役立つ可能性があるが、根拠はまだ少ない。", "note": "スコーピングレビュー。プレイヤーは、オンラインゲームで対立の解決、説得、人を率いることを練習したと報告している。教育の研究に比べてリーダーシップの研究ははるかに少なく、成人プレイヤーの研究もほとんどない。"}
},
"gamification-leadership-competencies-2024": {
  "en": {"slips": [["Points", "Levels", "Leaderboards"], ["Only 10.2% of instructors would consider role play, games, or simulation in leadership programs (Jenkins, 2013)!", "The Honeymoon Effect"], ["U-shaped effect over time", "Novelty effect, then familiarity", "ELESS design model"]], "find": "Gamification is well established in other subjects, but leadership training has used and tested it far less.", "note": "A literature review. The authors see gamification in leadership curricula as possible, and call for more study of how well it works."},
  "zh": {"head": "本综述所依据的理论框架", "tags": [["盖洛普领导力维度", "4"], ["自我决定理论的需求", "3"], ["Boyatzis 的智能类型", "3"], ["Day 等人的胜任力类型", "2"]], "slips": [["积分", "等级", "排行榜"], ["仅 10.2% 的教师会考虑在领导力课程中使用角色扮演、游戏或模拟（Jenkins, 2013）!", "“蜜月效应”"], ["随时间呈 U 形变化", "先有新奇效应，再到熟悉", "ELESS 设计模型"]], "find": "游戏化在其他学科已相当成熟，但在领导力培训中的应用和检验还少得多。", "note": "一篇文献综述。作者认为在领导力课程中使用游戏化是可行的，并呼吁进一步研究其效果。"},
  "ja": {"head": "このレビューがもとにした枠組み", "tags": [["ギャラップのリーダーシップ領域", "4"], ["自己決定理論の欲求", "3"], ["Boyatzisの知能", "3"], ["Dayらのコンピテンシー類型", "2"]], "slips": [["ポイント", "レベル", "ランキング"], ["リーダーシップ教育でロールプレイ、ゲーム、シミュレーションを検討する教員は10.2％のみ（Jenkins, 2013）!", "ハネムーン効果"], ["時間とともにU字型の効果", "新奇性の効果、その後の慣れ", "ELESS設計モデル"]], "find": "ゲーミフィケーションは他の教科では定着しているが、リーダーシップ研修での活用と検証はまだ少ない。", "note": "文献レビュー。著者らはリーダーシップ教育への導入は可能だとし、効果についてのさらなる研究を求めている。"}
},
"video-games-bridging-sla-catesol-2024": {
  "zh": {"slips": [["最优输入假说", "读写俱乐部", "情感过滤", "俱乐部成员身份"], ["文字说明", "角色对话", "叙事元素", "即时反馈"], ["英语词汇量增加 40%!", "聊天交流增加一倍!"]], "note": "一项理论与证据的综合，以 Krashen 的最优输入和俱乐部成员身份为基础，并结合第一作者在 Play to Learn（2020）中的游戏自我民族志。"}
},
"women-police-chiefs-self-perception-2024": {
  "en": {"find": "The women interviewed value empathy and de-escalation in their work. The authors see the barriers they face as structural.", "note": "Six women police chiefs and sheriffs in the U.S., interviewed over Zoom. They named limited childcare, a hyper-masculine culture, and few mentors. The authors argue that these can change with time."},
  "zh": {"head": "受访局长谈到的内容，按结果表统计（表1）", "tags": [["积极特质", "6"], ["突出的软技能", "5"], ["担任过的领导职务", "5"], ["关系层面的益处", "4"]], "slips": [["共情", "积极倾听", "解决冲突", "缓和局势"], ["玻璃天花板", "“老一辈”", "缺少导师或榜样", "托儿服务有限"], ["访谈了 6 位女性警察局长和治安官!", "2021 年女性占美国全职执法人员的 13.3%!"]], "find": "受访女性重视工作中的共情与缓和冲突的能力。作者认为她们面对的障碍是结构性的。", "note": "通过 Zoom 访谈了美国六位女性警察局长和治安官。她们提到托儿服务有限、过度男性化的文化以及缺少导师。作者认为这些都可以随时间改变。"},
  "ja": {"head": "署長たちが語った内容（結果の表1から集計）", "find": "インタビューを受けた女性たちは、共感と緊張緩和の力を重んじている。著者らは、彼女たちが直面する障壁を構造的なものと見る。", "note": "米国の女性警察署長と保安官6名にZoomでインタビューした。限られた保育、男性中心の文化、メンターの少なさが挙がった。著者らは、これらは時間とともに変えられると論じている。", "slips": [["共感", "積極的傾聴", "対立の解決", "緊張緩和"], ["ガラスの天井", "「オールド・ガード」", "メンターや手本が少ない", "保育の利用が限られる"], ["女性の警察署長と保安官6名にインタビュー!", "2021年、米国の常勤の法執行官に占める女性は13.3％!"]]}
},
"lingering-effects-class-ceiling-2024": {"by": ["M. Fadel, Z. Yin, S. Chen, K. Zhang, ", ", J. Llamas, M. Llamas"],
  "en": {"find": "Family background shapes who gets to develop as a leader, well before anyone applies for the job.", "note": "A literature review. It cites research in which people from a lower social class were 32% less likely to hold a managerial position, compared with 27% for gender and 25% for race."},
  "zh": {"head": "在美国进入管理层的可能性降低多少，按不利因素（Ingram & Oh, 2022）", "slips": [["出身较低阶层者担任管理职务的可能性低 32%!", "阶级天花板"], ["经济资源", "特权知识", "来自人脉的信息"], ["692 名青少年：家庭社会经济地位可预测领导潜力!", "教养方式与自尊起中介作用"]], "find": "早在求职之前，家庭背景就已影响谁有机会成长为领导者。", "note": "一篇文献综述。文中引用的研究显示，出身较低社会阶层的人担任管理职务的可能性低 32%，性别为 27%，种族为 25%。"},
  "ja": {"head": "米国で管理職に就く可能性の低さ、不利な要因別（Ingram & Oh, 2022）", "tags": [["社会階級", "32%"], ["性別", "27%"], ["人種", "25%"]], "slips": [["低い階級の出身者は管理職に就く可能性が32％低い!", "階級の天井"], ["経済的資源", "特権的な知識", "人脈から得る情報"], ["青少年692名：家庭の社会経済的地位がリーダーシップの可能性を予測!", "養育態度と自尊感情が媒介"]], "find": "誰がリーダーとして育つかには、就職よりずっと前から、家庭の背景が影響している。", "note": "文献レビュー。引用された研究では、低い社会階級の出身者が管理職に就く可能性は32％低く、性別では27％、人種では25％だった。"}
},
"female-leadership-development-2024": {
  "en": {"slips": [["Gender discrimination", "Family-first expectations", "Few female role models", "Missing equality laws"], ["Relational and inclusive style", "Achievement-oriented", "Task-oriented", "Caring and nurturing"], ["MENA female labor force participation is 18.61%, against about 46.3% worldwide!", "US women held 25.1% of senior executive positions at S&P 500 companies in 2017!"]]},
  "zh": {"slips": [["性别歧视", "以家庭为先的期待", "女性榜样少", "缺少平等法律"], ["重视关系与包容", "成就导向", "任务导向", "关怀与培育"], ["中东和北非女性劳动参与率为 18.61%，全球约为 46.3%!", "2017 年，女性占标普 500 公司高级管理职位的 25.1%!"]], "figs": ["图1 · 全球女性劳动参与率"]},
  "ja": {"slips": [["性差別", "家族優先の期待", "女性の手本が少ない", "平等に関する法律の不足"], ["関係を重んじる包摂的なスタイル", "達成志向", "課題志向", "思いやりと育成"], ["中東・北アフリカの女性の労働参加率は18.61％、世界全体では約46.3％!", "2017年、S&P 500企業の上級管理職に占める女性は25.1％!"]]}
},
"cultural-influences-leadership-2024": {
  "en": {"slips": [["Hierarchy and power distance", "Confucian roots", "Collectivism", "Conflict avoided"], ["Transformational", "Shared decision-making", "Growth mindset", "Emotional intelligence"], ["Fusion leadership", "Arab executives favored a mix of about 80% Western and 20% Arab practice!", "29 Eastern vs 173 Western reviews under the same search!"]], "find": "One leadership curriculum does not fit every culture. Programs in the East draw heavily on Western practice, and it does not always match local needs."},
  "zh": {"head": "综述中东西方各自的文化特征", "tags": [["东方特征", "6"], ["西方特征", "6"], ["仆人式领导研究涉及的国家", "5"]], "slips": [["等级与权力距离", "儒家渊源", "集体主义", "回避冲突"], ["变革型", "共同决策", "成长型思维", "情绪智力"], ["融合式领导", "阿拉伯地区的高管偏好约 80% 西方、20% 阿拉伯做法的组合!", "同一检索式：东方综述 29 篇，西方 173 篇!"]], "find": "一套领导力课程无法适用于所有文化。东方的课程大量借鉴西方做法，但未必符合当地的需要。"},
  "ja": {"head": "レビューが挙げる東西それぞれの文化的特徴", "tags": [["東洋の特徴", "6"], ["西洋の特徴", "6"], ["サーバント・リーダーシップ研究の対象国", "5"]], "slips": [["階層と権力格差", "儒教の影響", "集団主義", "対立を避ける"], ["変革型", "共同の意思決定", "成長マインドセット", "感情知能"], ["融合型リーダーシップ", "アラブ諸国の幹部は西洋約80％、アラブ約20％の組み合わせを好んだ!", "同じ検索式で東洋29件、西洋173件のレビュー!"]], "find": "一つのリーダーシップ教育がすべての文化に合うわけではない。東洋の課程は西洋の実践を多く取り入れているが、現地の必要に合わないこともある。"}
},
"building-pathways-female-leaders-2024": {
  "en": {"slips": [["Unpaid labor", "Gender harassment", "Glass ceiling", "Lack of legal protection"], ["Mentorship", "Patrons, not only mentors", "Networking", "Retention in academic medicine"], ["Women hold about 5% of CEO positions worldwide!", "Rural Guinea: 25.6 vs 7.2 weekly hours of domestic labor, women vs men!"]], "find": "The review names two barriers, unpaid labor and harassment at work, and one enabler that works across cultures, which is mentoring."},
  "zh": {"slips": [["无偿劳动", "性别骚扰", "玻璃天花板", "缺乏法律保护"], ["导师指导", "需要提携者，也需要导师", "人际网络", "学术医学领域的留任"], ["全球女性约占 CEO 职位的 5%!", "几内亚农村：每周家务劳动，女性 25.6 小时，男性 7.2 小时!"]], "find": "综述指出两个障碍，即无偿劳动和职场骚扰，以及一个在不同文化中都有效的助力，即导师指导。"},
  "ja": {"tags": [["個人", "3"], ["コミュニティ", "2"], ["制度と法律", "3"]], "slips": [["無償労働", "ジェンダーハラスメント", "ガラスの天井", "法的保護の不足"], ["メンタリング", "メンターに加えて後援者", "ネットワーク", "学術医療での定着"], ["世界のCEO職に占める女性は約5％!", "ギニア農村部の家事労働は週に女性25.6時間、男性7.2時間!"]], "find": "レビューが挙げる障壁は無償労働と職場でのハラスメントの二つ。文化を問わず支えになるのはメンタリングである。"}
},
"critical-questions-2023-blended-learning": {
  "zh": {"head": "所引研究指出的益处（数字为引用的研究数）"}, "ja": {"head": "引用した研究が示す利点（数字は引用研究の数）"}
},
"pathway-forward-women-police-chiefs-2023": {"doi": "10.57229/2834-2267.1033",
  "en": {"tags": [["Communication", "3"], ["Being in a new department", "2"], ["Overtasking", "1"], ["Overthinking", "1"], ["Introversion", "1"], ["Role-related stress", "1"]]},
  "zh": {"head": "访谈中编码的挑战（表1，数字为提到该项的局长人数）", "tags": [["沟通", "3"], ["进入新部门", "2"], ["任务过多", "1"], ["想得过多", "1"], ["性格内向", "1"], ["职务压力", "1"]], "slips": [["改善沟通", "安静思考的时间", "情绪智力"], ["一致性", "授权", "玻璃天花板", "玻璃悬崖"], ["联系了 200 多位局长，6 位接受访谈!", "沟通是首要挑战，也是首要策略，各占 50%!"]], "find": "沟通是这些局长最大的挑战，也是她们应对挑战的主要方式。"},
  "ja": {"head": "インタビューから抽出した課題（表1、数字は挙げた署長の人数）", "tags": [["コミュニケーション", "3"], ["新しい部署", "2"], ["業務の抱え込み", "1"], ["考えすぎ", "1"], ["内向性", "1"], ["職務上のストレス", "1"]], "slips": [["コミュニケーションの改善", "静かに考える時間", "感情知能"], ["一貫性", "権限委譲", "ガラスの天井", "ガラスの崖"], ["200名以上の署長に連絡し、6名にインタビュー!", "最大の課題も最大の対策もコミュニケーション、各50％!"]], "find": "署長たちにとって、コミュニケーションは最大の課題であり、それを乗り越える主な方法でもある。", "note": "法執行の経験15年以上、署長経験4年以上の女性警察署長6名にZoomでインタビューし、NVivo Pro 12でコーディングした。"}
},
"press-start-to-play-2022": {
  "zh": {"head": "摘要中提出的研究设计", "tags": [["领导力的三个方面：特征、风格、策略", "3"], ["作者，均来自佩珀代因大学", "4"], ["研究取向：质性、现象学", "2"], ["参考文献", "1"]], "slips": [["联盟领袖", "即时战略（RTS）游戏", "电竞观赛"], ["领袖在游戏中的亲身经历", "给玩家和开发者的启示", "用游戏培养领导能力"]]},
  "ja": {"head": "要旨で提案された研究の構成", "tags": [["リーダーシップの三つの側面：特性、スタイル、戦略", "3"], ["著者、全員ペパーダイン大学所属", "4"], ["研究方法：質的、現象学的", "2"], ["参考文献", "1"]], "slips": [["アライアンスのリーダー", "リアルタイムストラテジー（RTS）ゲーム", "eスポーツの観戦"], ["リーダー自身のゲーム内経験", "プレイヤーと開発者への示唆", "リーダーシップを育てるゲーム"]]}
},
"play-to-learn-catesol-poster-2020": {
  "zh": {"head": "谁在玩游戏，海报上的主要数据", "tags": [["美国成年人中的玩家", "65%"], ["至少有一名玩家的美国家庭", "3/4"], ["拥有游戏设备的家庭", "64%"], ["认为游戏有教育意义的家长", "70%+"], ["全球玩家，2019 年底", "24.7 亿"]], "slips": [["翻转课堂教案模板", "选择游戏的六个标准"], ["按语言水平、年龄和游戏类型分类的活动", "课堂中的实际做法"], ["中国约有 3 亿英语学习者!", "美国公立学校有近 500 万英语学习者（2015）!"]], "note": "一张海报，分享小组设计的翻转课堂教案、选择游戏的标准，以及可直接用于课堂的游戏活动。"},
  "ja": {"head": "ゲームをするのは誰か、ポスターの主な数字", "tags": [["米国の成人のうちゲームをする人", "65%"], ["ゲームをする人がいる米国の世帯", "3/4"], ["ゲーム機を持つ世帯", "64%"], ["ゲームを教育的と考える保護者", "70%+"], ["世界のゲーム人口、2019年末", "24.7億"]], "slips": [["反転授業の授業案テンプレート", "ゲーム選びの六つの基準"], ["習熟度、年齢、ジャンル別のゲーム活動", "教室での実践例"], ["中国の英語学習者は約3億人!", "米国の公立学校の英語学習者は約500万人（2015年）!"]]}
}
};
(() => { const S = window.TH_SUMMARIES || {}; for (const k in TH_FIX) { const d = S[k]; if (!d) continue; for (const f in TH_FIX[k]) { const v = TH_FIX[k][f]; if (f === 'hide') { d.figs.splice(v, 1); ['en', 'zh', 'ja'].forEach((l) => d[l] && d[l].figs.splice(v, 1)); } else if (typeof v === 'string') d[f] = v; else if (d[f]) Object.assign(d[f], v); } } })();
