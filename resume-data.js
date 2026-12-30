/**
 * resume-data.js — CONTENT SSOT（內容資料單一事實來源）
 * 專為「國立清華大學音樂學系碩士班（演奏組／主修法國號）」申請設計
 * 僅包含純結構化資料，嚴禁夾雜 HTML 字串、CSS 樣式或 DOM 操作。
 */

window.RESUME_DATA = Object.freeze({
  meta: {
    pageTitle: "余秉錡 Pi-Chi Yu｜國立清華大學音樂學系碩士班申請作品集（法國號）",
    description:
      "余秉錡（Pi-Chi Yu）116 學年度國立清華大學音樂學系碩士班演奏組（主修法國號）申請作品集：含個人獨奏影像、歷年演奏曲目表、研究計畫、演出實績與古典現場錄音實務。",
  },

  ui: {
    skipToContent: "跳至主要內容",
    navLabel: "主導覽列",
    navItems: [
      { id: "highlights", label: "核心實績" },
      { id: "repertoire", label: "演奏曲目" },
      { id: "research", label: "研究計畫" },
      { id: "cases", label: "實踐案例" },
      { id: "experience", label: "經歷與獲獎" },
      { id: "videos", label: "演出影像" },
    ],
    themeToggle: {
      toDark: "深色模式",
      toLight: "淺色模式",
      ariaLabel: "切換淺色或深色閱讀模式",
    },
    menuToggle: {
      openLabel: "目錄",
      closeLabel: "收合",
      ariaLabel: "展開或收合章節目錄",
    },
    copyEmail: {
      idle: "複製信箱",
      copied: "已複製",
      failed: "複製失敗",
    },
    sections: {
      applicationFocus: {
        index: "00",
        tag: "GRADUATE APPLICATION",
      },
      highlights: {
        index: "01",
        tag: "KEY ACHIEVEMENTS",
        title: "核心實績總覽",
        subtitle: "2023–2026 年間經由全國音樂大賽、公開樂團演出、國際大師班與專業場館實務累積之紀錄。",
      },
      programFit: {
        index: "02",
        tag: "NTHU PROGRAM FIT",
        title: "報考動機與清大碩士班契合度",
        subtitle: "對應國立清華大學音樂學系碩士班演奏組（畢業音樂會 ＋ 樂曲演奏詮釋報告）之合奏制度與跨域課程資源。",
        needLabel: "清大演奏組修業特色",
        matchLabel: "個人背景與對應實績",
      },
      cases: {
        index: "03",
        tag: "PERFORMANCE & ACOUSTIC PRACTICE",
        title: "演奏與聲學實踐案例",
        subtitle: "以「真實問題 → 關鍵做法 → 具體成果」呈現練琴方法重建、場館現場錄音與跨編制合奏實務。",
        perspectiveLabel: "閱讀視角",
        perspectives: [
          {
            key: "performance",
            label: "演奏實踐",
            hint: "聚焦音樂詮釋、練習方法重建、跨編制音色切換與舞臺抗壓調適。",
          },
          {
            key: "research",
            label: "聲學與研究方法",
            hint: "聚焦主客觀聽感落差觀察、錄音實作驗證與樂曲演奏詮釋報告之方法銜接。",
          },
        ],
        labels: {
          problem: "問題背景",
          action: "關鍵做法",
          result: "具體成果",
        },
      },
      repertoire: {
        index: "04",
        tag: "REPERTOIRE",
        title: "歷年演奏曲目表",
        subtitle: "涵蓋法國號獨奏（11 首）、室內樂與重奏（10 首）及交響樂團代表曲目（8 首）。",
        tabs: [
          { key: "solo", label: "獨奏曲目", count: "11" },
          { key: "chamber", label: "室內樂與重奏", count: "10" },
          { key: "orchestral", label: "樂團代表曲目", count: "8" },
        ],
      },
      research: {
        index: "05",
        tag: "RESEARCH PROPOSAL",
        title: "樂曲演奏詮釋報告研究計畫",
        subtitle: "結合樂譜分析、當代商業立體聲錄音比較與多距離現場收音回饋，服務於碩士畢業音樂會之舞臺詮釋。",
        questionsTitle: "研究問題",
        methodsTitle: "三階段研究方法與限制界定",
        outlineTitle: "預計章節架構",
        scheduleTitle: "碩士兩年修業、研究與展演進度規劃",
        referencesTitle: "初步參考文獻與有聲資料",
        toggleRefsOpen: "展開完整參考文獻",
        toggleRefsClose: "收合參考文獻",
      },
      experience: {
        index: "06",
        tag: "EXPERIENCE & HONORS",
        title: "專業經歷、師承、學歷與獲獎",
        subtitle: "採「近詳遠略」呈現：重點項目保留完整實務細節，其餘公開演出與早期紀錄可展開檢視。",
        recentTitle: "重點實務經歷",
        archiveToggleOpen: "展開其餘公開演出與大師班紀錄",
        archiveToggleClose: "收合其餘公開演出與大師班紀錄",
        eduTitle: "學歷與師承",
        certTitle: "國際大師班、音樂節與講座紀錄",
        awardsTitle: "競賽獲獎與獎學金（112–115 學年度）",
        skillsTitle: "專業技術與跨領域實作能力",
        linkText: "演出影像",
      },
      videos: {
        index: "07",
        tag: "PERFORMANCE ARCHIVES",
        title: "個人獨奏與公開演出影像",
        subtitle: "置頂為先前營隊甄選錄製之個人法國號獨奏影像，下方為公開樂團演出實況與跨系錄像作品，皆於新分頁安全開啟。",
        featuredCtaLabel: "開啟 YouTube 觀看獨奏影像",
        watchLabel: "開啟 YouTube",
      },
    },
    footer: {
      note: "國立清華大學音樂學系碩士班（演奏組／主修法國號）116 學年度申請輔助網站",
      copyright: "© 2026 余秉錡 Pi-Chi Yu",
      backToTop: "回到頂部",
    },
  },

  profile: {
    badge: "116 學年度 ｜ 國立清華大學音樂學系碩士班申請（演奏組／主修法國號）",
    name: "余秉錡",
    englishName: "Pi-Chi Yu",
    role: "法國號主修 ｜ 副修音響技術",
    affiliation: "實踐大學音樂學系（2027 預計畢業）",
    mentors: "主修師事：王濟揚 助理教授 ／ 副修師事：邵柯翰 講師",
    location: "臺北，臺灣",
    summary:
      "音樂起點始於松山工農化工科管樂社，考取高雄科技大學化工與材料工程系後，因對法國號演奏的深切渴望，以特殊選才考入實踐大學音樂學系，主修法國號並副修音響技術。大學期間累計 27 場公開演出、8 項全國暨臺北市音樂比賽獲獎，接受 4 位國際交響樂團首席大師班指導，並隨師參與國家兩廳院演奏廳錄音及擔任臺北表演藝術中心藍盒子劇場音響技術執行。期盼結合演奏本體與聲學視野，於清華大學深耕樂團合奏與詮釋研究。",
    photo: {
      src: "assets/profile-stage.jpg",
      alt: "余秉錡於音樂廳舞臺演出現場留影",
      width: 960,
      height: 720,
    },
    email: "valentine930509@gmail.com",
    primaryCta: {
      label: "觀看個人獨奏影像",
      href: "https://youtu.be/5tm8pOhYVKs",
    },
    contacts: [
      {
        label: "Email",
        value: "valentine930509@gmail.com",
        href: "mailto:valentine930509@gmail.com",
        external: false,
      },
    ],
  },

  applicationFocus: {
    label: "報考目標與研究方向",
    headline:
      "申請國立清華大學音樂學系碩士班演奏組（主修法國號），期望透過紮實的管弦樂與管樂合奏訓練，並結合藝術學院與科技藝術研究所之聲響跨領域資源，完成《理查・史特勞斯第二號法國號協奏曲》畢業音樂會暨樂曲演奏詮釋報告。",
    tracks: [
      {
        label: "演奏與合奏深化",
        content:
          "針對法國號樂團片段進行更精細的專業訓練，深化吹奏穩定度、音色細膩度，並於清大四學期管弦樂合奏、兩學期管樂合奏與室內樂課程中累積大型編制實戰。",
      },
      {
        label: "跨域聲學連結",
        content:
          "延續大學副修音響技術基礎，選修清大藝術學院與科技藝術研究所之聲響藝術、聲音設計與音像創作課程，將現場收音與空間聲學判斷直接反饋回舞臺詮釋。",
      },
    ],
  },

  featuredVideo: {
    badge: "SOLO RECORDING",
    year: "營隊甄選錄影",
    title: "法國號個人獨奏影像（營隊甄選實況）",
    description:
      "先前用於管弦樂營隊甄選之個人法國號獨奏實況錄影，供審查委員檢視個人音色控制、樂句呼吸與吹奏穩定度。",
    href: "https://youtu.be/5tm8pOhYVKs",
    shortUrl: "youtu.be/5tm8pOhYVKs",
    tags: ["法國號獨奏", "營隊甄選錄影", "個人實況"],
  },

  highlights: [
    {
      code: "01",
      value: "8",
      unit: "項獲獎",
      title: "全國暨臺北市音樂大賽實績",
      detail:
        "112–115 學年度橫跨法國號獨奏、銅管五重奏與木管五重奏，累計 3 次全國特優、1 次臺北市獨奏優等第一，並連續 2 學年度獲實踐大學學行成績優良獎學金。",
    },
    {
      code: "02",
      value: "27",
      unit: "場演出",
      title: "大型樂團與室內樂實戰",
      detail:
        "2023–2026 年參與 2025 NTSO 國際青少年管弦樂營、2024 嘉義市國際管樂節、聯合獨奏會與多場交響／管樂團公演，接受 4 位國際交響樂團首席大師班指導。",
    },
    {
      code: "03",
      value: "5",
      unit: "場場館實務",
      title: "古典現場錄音 × 專業劇場音響",
      detail:
        "隨師參與國家兩廳院演奏廳與校內協奏曲音樂會錄音後製（AB／XY 與 Spot-mic），並於臺北表演藝術中心藍盒子擔任音響技術執行。",
    },
  ],

  programFit: [
    {
      code: "FIT 01",
      title: "紮實的管弦樂與管樂合奏制度",
      need:
        "清大音樂系碩士班演奏組規劃四學期管弦樂合奏、兩學期管樂合奏與室內樂課程，重視演奏者在不同編制下的聲部平衡與音色融合能力。",
      evidences: [
        "於 2025 NTSO 國際青少年管弦樂營演出蕭士塔高維契《第五號交響曲》（1st Horn），並參與國北教大貝多芬《第九號交響曲》（3rd Horn）協演與方舟藝術交響樂團多場音樂會。",
        "112–114 學年度連續 3 年獲全國學生音樂比賽大專組五重奏特優（銅管 2 次、木管 1 次），實證在木管細膩織度與銅管厚實聲響間靈活切換的能力。",
      ],
    },
    {
      code: "FIT 02",
      title: "畢業音樂會與高壓獨奏之自主修正力",
      need:
        "演奏組採「畢業音樂會 ＋ 樂曲演奏詮釋報告」並通過口試之制度，要求研究生具備面對高難度獨奏曲目的自律練習系統與舞臺穩定度。",
      evidences: [
        "獲 113 學年度臺北市西區大專組法國號獨奏「優等第一」；歷經全國賽《En forêt, Op. 40》低潮後，建立「三次心理排練法」搭配錄音逐段比對，應用於 2026 聯合音樂會與 ESO 模擬甄選。",
        "接受柏林愛樂、雪梨、斯德哥爾摩皇家愛樂與新加坡交響樂團共 4 位國際首席大師班指導，並參與荷蘭皇家大會堂管弦樂團首席 Katy Woolley 演奏身心調適專題講座。",
      ],
    },
    {
      code: "FIT 03",
      title: "清大藝術學院與科技藝術研究所跨域資源",
      need:
        "清華大學具備藝術學院與科技藝術研究所之聲響藝術、聲音設計、音像創作課程及跨所選修彈性，適合延伸古典演奏與現代聲學的結合。",
      evidences: [
        "大學副修音響技術（師事邵柯翰講師），隨師參與國家兩廳院演奏廳現場收音與校內協奏曲 Pro Tools 多軌後製，並跨系選修媒體傳達設計課程完成平面與錄像實作。",
        "已擬定以《理查・史特勞斯第二號法國號協奏曲》為核心之樂曲演奏詮釋報告計畫，結合大師錄音比較與多距離收音回饋，直接應用於碩士畢業音樂會。",
      ],
    },
  ],

  caseStudies: [
    {
      code: "CASE 01",
      category: "獨奏曲目突破與練習方法重建",
      period: "2024–2026",
      title: "從全國賽低潮重建練琴系統：Eugène Bozza《En forêt, Op. 40》",
      perspectives: {
        performance: {
          tags: ["法國號獨奏", "心像排練", "錄音對照檢核", "上臺心態調適"],
          problem:
            "首次參加 113 學年度全國學生音樂比賽大專組個人賽時，自選曲為對穩定度、音色細膩度與耐力要求極高的 Eugène Bozza《En forêt, Op. 40》。因缺乏大型獨奏賽經驗且受緊張影響，表現不如預期，賽後一度陷入盲目重複卻無效的練琴瓶頸。",
          actions: [
            "導入以心像練習為基礎的「三次心理排練法」：修正困難樂段或舊肌肉習慣前，先在腦中完整演練三次正確吹奏流程，再實際吹奏。",
            "拆解樂句進行慢練，將個人練習錄音與大師商業版本逐段比對，檢視音色均勻度、起音與換氣細節。",
            "結合荷蘭皇家大會堂管弦樂團首席 Katy Woolley 講座所學，覺察上臺緊張時的身體反應，建立具體的臨場調適步驟。",
          ],
          result:
            "擺脫無效重複，面對技術瓶頸時能更快穩住心態、精準定位問題所在，並將這套檢核流程延續至 2026 年 1 月聯合音樂會、ESO 模擬甄選與 115 學年度臺北市賽優等。",
        },
        research: {
          tags: ["聽感誤差", "有聲紀錄比對", "自我檢核流程"],
          problem:
            "個人賽受挫讓我意識到，單靠當下主觀體感反覆吹奏，無法客觀辨識音色斷層與舊習慣發生的精確位置。",
          actions: [
            "建立「事前心像模擬 → 錄音紀錄 → 對照參照版本」的檢核迴路，把抽象的「吹不順」拆解為起音、氣息支撐與音色明暗等可觀察項目。",
            "持續以錄音回放檢驗每次微調後的實際聲響變化，而非僅憑吹奏當下的體感判斷。",
          ],
          result:
            "養成以有聲資料輔助詮釋修正的習慣，此實務邏輯直接延伸為碩士詮釋報告中「法國號演奏者日常自我錄音檢核流程」的雛形。",
        },
      },
    },
    {
      code: "CASE 02",
      category: "古典音樂現場錄製與聲學平衡實戰",
      period: "2025–2026",
      title: "國家兩廳院演奏廳、協奏曲後製與北藝中心藍盒子實務",
      perspectives: {
        performance: {
          tags: ["國家兩廳院演奏廳", "北藝中心藍盒子", "空間殘響判讀", "聲部音量配置"],
          problem:
            "演奏者在舞臺上常只專注於耳邊聽見的自身聲響，容易忽略廳堂殘響傳達至觀眾席後的實際音色融合與獨奏／全奏比例。",
          actions: [
            "114 上學期隨副修老師進入國家兩廳院演奏廳，參與法曼長笛室內樂團現場錄音架設與後製，近距離觀察舞臺站位微差如何左右聲場平衡與相位。",
            "114 下學期隨師參與系上協奏曲比賽優勝者音樂會（管樂團／管弦樂團）後製，對照現場音樂會、實況錄音與錄音室母帶建立聲音判斷基準。",
            "2026 年 7 月參與臺北表演藝術中心藍盒子《房間裡的大象》擔任音響技術執行，從劇場監聽配置理解樂手於複雜舞臺上的聽覺需求。",
          ],
          result:
            "累積跨場館實務後，回到法國號演奏與合奏排練時，能從整個音樂廳的空間殘響出發檢視自身音色投射與各聲部音量配置。",
        },
        research: {
          tags: ["Pro Tools", "AB / XY 主系統", "Spot-mic 整合", "多距離收音基礎"],
          problem:
            "兩廳院實作顯示舞臺站位些微偏差即會影響左右聲道平衡與相位；協奏曲混音中，音量自動化若過度壓平會失去現場張力，若控制不足又會讓全奏掩蓋獨奏線條。",
          actions: [
            "隨師實作古典室內樂現場麥克風擺位與後製，建立廳堂殘響與收音距離的第一手操作經驗。",
            "於協奏曲後製中練習以 Pro Tools 整合 AB／XY 主立體聲與獨奏補點麥克風（Spot-mic），並在保留樂句動態的前提下微調音量自動化。",
            "於北藝中心藍盒子與技術團隊共同執行 PA 喇叭與 IEM 監聽系統架設，熟悉專業演藝場館音訊訊號鏈。",
          ],
          result:
            "具備實際執行排練室與音樂廳「近場補點 vs. 廳堂主立體聲」同步收音的實務基礎，讓碩士詮釋報告中的現場收音回饋具備高度可行性。",
        },
      },
    },
    {
      code: "CASE 03",
      category: "跨編制合奏與聽感落差觀察",
      period: "2023–2026",
      title: "NTSO 交響樂營 × 跨編制五重奏：縮小法國號臺上下聽感落差",
      perspectives: {
        performance: {
          tags: ["NTSO 管弦樂營", "木管／銅管五重奏", "音色切換", "樂團聲部融合"],
          problem:
            "法國號因喇叭口朝右後方發聲，演奏者在臺上的聽感與其他聲部、觀眾席實際聽見的聲響存在顯著落差；面對木管五重奏、銅管五重奏與大型交響樂團時，需依編制即時調整音色與投射。",
          actions: [
            "大學期間參與三次銅管五重奏與兩次木管五重奏競賽，刻意磨練在清透木管與厚實銅管之間切換音色與音量的彈性。",
            "2025 年 8 月參與國立臺灣交響樂團（NTSO）國際青少年管弦樂營，於 10 天密集排練中擔任 1st Horn 演出蕭士塔高維契《第五號交響曲》，感受成為大型交響織體一部分的合奏狀態。",
            "持續透過國北教大《貝多芬第九號交響曲》協演、方舟藝術交響樂團等 27 場演出累積跨編制合奏默契。",
          ],
          result:
            "112–114 學年度連續 3 年獲全國學生音樂比賽大專組五重奏特優（銅管 2 次、木管 1 次），並於 NTSO 樂營確立以樂團合奏為研究所階段核心深造方向。",
        },
        research: {
          tags: ["演奏與錄音研究", "詮釋報告設計", "當代立體聲比較"],
          problem:
            "檢視臺灣博碩士論文系統中針對《史特勞斯第二號法國號協奏曲》之既有研究，多聚焦於樂譜分析與主觀演奏心得，較少結合當代有聲資料比較與現場收音空間視角。",
          actions: [
            "銜接西方「演奏與錄音研究（Cook et al., 2009）」脈絡，以 Boosey & Hawkes 樂譜標定三大關鍵樂段。",
            "選取 2005–2022 年三份商業數位立體聲錄音（Eric Ruske、Samuel Seidenberg、曾韻），並納入商業母帶後製限制說明，搭配 Sonic Visualiser 與 Pro Tools 觀察速度彈性、分句與聲響呈現。",
            "於排練室與音樂廳同步錄製近場與廳堂訊號，比對不同殘響條件下之相對聽感落差。",
          ],
          result:
            "形成結構嚴謹的五章節詮釋報告架構，將樂團與獨奏實務痛點直接轉化為可驗證的詮釋策略與畢業音樂會舞臺呈現。",
        },
      },
    },
  ],

  repertoire: {
    solo: [
      {
        period: "古典時期 Classical",
        items: [
          {
            no: "01",
            composer: "Wolfgang Amadeus Mozart (1756–1791)",
            work: "Horn Concerto No. 2 in E-flat major, K. 417, I. Allegro maestoso",
            zh: "沃夫岡・阿瑪迪斯・莫札特：《降 E 大調第二號法國號協奏曲》，作品 K. 417（第一樂章）",
          },
          {
            no: "02",
            composer: "Wolfgang Amadeus Mozart (1756–1791)",
            work: "Horn Concerto No. 3 in E-flat major, K. 447, I. Allegro",
            zh: "沃夫岡・阿瑪迪斯・莫札特：《降 E 大調第三號法國號協奏曲》，作品 K. 447（第一樂章）",
          },
          {
            no: "03",
            composer: "Wolfgang Amadeus Mozart (1756–1791)",
            work: "Horn Concerto No. 4 in E-flat major, K. 495",
            zh: "沃夫岡・阿瑪迪斯・莫札特：《降 E 大調第四號法國號協奏曲》，作品 K. 495",
          },
          {
            no: "04",
            composer: "Luigi Cherubini (1760–1842)",
            work: "Two Sonatas for Horn and Strings, No. 2 in F major: Allegro moderato",
            zh: "路易吉・凱魯比尼：《給法國號與弦樂的兩首奏鳴曲》，F 大調第二號（中庸的快板）",
          },
          {
            no: "05",
            composer: "Ludwig van Beethoven (1770–1827)",
            work: "Horn Sonata in F major, Op. 17, I. Allegro moderato",
            zh: "路德維希・范・貝多芬：《F 大調法國號奏鳴曲》，作品 17（第一樂章）",
          },
        ],
      },
      {
        period: "浪漫與晚期浪漫時期 Romantic & Late Romantic",
        items: [
          {
            no: "06",
            composer: "Richard Strauss (1864–1949)",
            work: "Horn Concerto No. 1 in E-flat major, Op. 11, TrV 117",
            zh: "理查・史特勞斯：《降 E 大調第一號法國號協奏曲》，作品 11，TrV 117",
          },
          {
            no: "07",
            composer: "Richard Strauss (1864–1949)",
            work: "Horn Concerto No. 2 in E-flat major, TrV 283, I. Allegro",
            zh: "理查・史特勞斯：《降 E 大調第二號法國號協奏曲》，TrV 283（第一樂章）",
          },
          {
            no: "08",
            composer: "Reinhold Glière (1875–1956)",
            work: "Horn Concerto in B-flat major, Op. 91, III. Moderato – Allegro vivace",
            zh: "萊因霍爾德・格里耶爾：《降 B 大調法國號協奏曲》，作品 91（第三樂章）",
          },
          {
            no: "09",
            composer: "Reinhold Glière (1875–1956)",
            work: 'Four Pieces for Horn and Piano, Op. 35 ("Romance," Op. 35, No. 6; "Valse triste," Op. 35, No. 7; "Nocturne," Op. 35, No. 10; "Intermezzo," Op. 35, No. 11)',
            zh: "萊因霍爾德・格里耶爾：《給法國號與鋼琴的四首小品》，作品 35（選粹：〈浪漫曲〉、〈悲傷圓舞曲〉、〈夜曲〉、〈間奏曲〉）",
          },
        ],
      },
      {
        period: "二十世紀作品 20th Century",
        items: [
          {
            no: "10",
            composer: "Eugène Bozza (1905–1991)",
            work: "En forêt, Op. 40",
            zh: "歐仁・鮑薩：《森林中》，作品 40",
            italicWork: true,
          },
          {
            no: "11",
            composer: "Bernhard Krol (1920–2013)",
            work: "Laudatio for Solo Horn",
            zh: "伯恩哈德・克羅爾：《讚歌》（無伴奏法國號獨奏）",
            italicWork: true,
          },
        ],
      },
    ],
    chamber: [
      {
        period: "木管五重奏 Woodwind Quintet",
        items: [
          {
            no: "01",
            composer: "Franz Danzi (1763–1826)",
            work: "Wind Quintet in G minor, Op. 56, No. 2, IV. Allegretto",
            zh: "法蘭茲・丹齊：《G 小調木管五重奏》，作品 56 之 2（第四樂章）",
          },
          {
            no: "02",
            composer: "Carl Nielsen (1865–1931)",
            work: "Wind Quintet, Op. 43, I. Allegro ben moderato",
            zh: "卡爾・尼爾森：《木管五重奏》，作品 43（第一樂章）",
          },
          {
            no: "03",
            composer: "Robert Muczynski (1929–2010)",
            work: "Quintet for Winds, Op. 45",
            zh: "羅伯特・穆欽斯基：《木管五重奏》，作品 45",
          },
          {
            no: "04",
            composer: "Jeff Smallman (b. 1965)",
            work: "Caprice for Woodwind Quintet",
            zh: "傑夫・斯莫曼：《給木管五重奏的隨想曲》",
          },
        ],
      },
      {
        period: "銅管五重奏 Brass Quintet",
        items: [
          {
            no: "05",
            composer: "Victor Ewald (1860–1935)",
            work: "Brass Quintet No. 1 in B-flat minor, Op. 5, III. Allegro moderato",
            zh: "維克多・艾瓦德：《降 B 小調第一號銅管五重奏》，作品 5（第三樂章）",
          },
          {
            no: "06",
            composer: "Victor Ewald (1860–1935)",
            work: "Brass Quintet No. 3 in D-flat major, Op. 7, I. Allegro moderato",
            zh: "維克多・艾瓦德：《降 D 大調第三號銅管五重奏》，作品 7（第一樂章）",
          },
          {
            no: "07",
            composer: "Lew Pollack (1895–1946), arr. Steve Cooper",
            work: '"That\'s a Plenty" for Brass Quintet',
            zh: "盧・波拉克（史蒂夫・庫柏 編曲）：〈綽綽有餘〉（銅管五重奏版）",
          },
          {
            no: "08",
            composer: "Michael Kamen (1948–2003)",
            work: "Quintet (for Canadian Brass)",
            zh: "麥可・卡門：《銅管五重奏》（為加拿大銅管五重奏所作）",
          },
          {
            no: "09",
            composer: "Itaru Sakai (b. 1970)",
            work: "Introduction and Allegro for Brass Quintet",
            zh: "酒井格：《序奏與快板》（為銅管五重奏所作）",
          },
        ],
      },
      {
        period: "法國號三重奏 Horn Trio",
        items: [
          {
            no: "10",
            composer: "Johannes Brahms (1833–1897)",
            work: "Horn Trio in E-flat major, Op. 40, I. Andante – Poco più animato",
            zh: "約翰尼斯・布拉姆斯：《降 E 大調法國號三重奏》，作品 40（第一樂章）",
          },
        ],
      },
    ],
    orchestral: [
      {
        period: "交響樂團代表曲目 Orchestral Repertoire",
        items: [
          {
            no: "01",
            composer: "Ludwig van Beethoven (1770–1827)",
            work: "Symphony No. 5 in C minor, Op. 67",
            zh: "路德維希・范・貝多芬：《C 小調第五號交響曲》，作品 67",
            part: "1st Horn",
          },
          {
            no: "02",
            composer: "Ludwig van Beethoven (1770–1827)",
            work: 'Symphony No. 9 in D minor, Op. 125 ("Choral")',
            zh: "路德維希・范・貝多芬：《D 小調第九號交響曲〈合唱〉》，作品 125",
            part: "3rd Horn",
          },
          {
            no: "03",
            composer: "Felix Mendelssohn (1809–1847)",
            work: 'Symphony No. 3 in A minor, Op. 56 ("Scottish")',
            zh: "費利克斯・孟德爾頌：《A 小調第三號交響曲〈蘇格蘭〉》，作品 56",
            part: "2nd Horn",
          },
          {
            no: "04",
            composer: "Richard Wagner (1813–1883)",
            work: "Siegfried-Idyll, WWV 103",
            zh: "理查・華格納：《齊格飛牧歌》，WWV 103",
            part: "1st Horn",
            italicWork: true,
          },
          {
            no: "05",
            composer: "Johannes Brahms (1833–1897)",
            work: "Serenade No. 1 in D major, Op. 11",
            zh: "約翰尼斯・布拉姆斯：《D 大調第一號小夜曲》，作品 11",
            part: "1st Horn",
          },
          {
            no: "06",
            composer: "Johannes Brahms (1833–1897)",
            work: "Variations on a Theme by Haydn, Op. 56a",
            zh: "約翰尼斯・布拉姆斯：《海頓主題變奏曲》，作品 56a",
            part: "1st Horn",
          },
          {
            no: "07",
            composer: "Gustav Mahler (1860–1911)",
            work: "Symphony No. 4 in G major",
            zh: "古斯塔夫・馬勒：《G 大調第四號交響曲》",
            part: "1st Horn",
          },
          {
            no: "08",
            composer: "Dmitri Shostakovich (1906–1975)",
            work: "Symphony No. 5 in D minor, Op. 47",
            zh: "德米特里・蕭士塔高維契：《D 小調第五號交響曲》，作品 47",
            part: "1st Horn",
          },
        ],
      },
    ],
  },

  researchPlan: {
    title: "理查・史特勞斯《第二號法國號協奏曲》之演奏詮釋研究：結合大師錄音比較與現場收音視角",
    keywords: [
      "理查・史特勞斯",
      "第二號法國號協奏曲",
      "法國號演奏詮釋",
      "錄音比較分析",
      "現場收音",
    ],
    motivation:
      "理查・史特勞斯於 1942 年完成的《第二號降 E 大調法國號協奏曲》（TrV 283），轉向近似莫札特的清澈織度與室內樂式對話，包含大量弱奏線條與輕巧斷奏。由於法國號喇叭口朝右後方發聲，演奏位置聽感與觀眾席接收到的聲響存在顯著落差；本研究旨在將錄音分析與現場收音視角帶入詮釋，建立縮小臺上下聽感落差的具體演奏策略，並落實於清大碩士畢業音樂會與樂曲演奏詮釋報告。",
    questions: [
      "《第二號法國號協奏曲》在晚期古典語彙與精簡的管弦樂織度下，對法國號演奏者構成哪些具體的技術與詮釋難點？",
      "三份當代商業數位立體聲錄音在不同編制（室內樂團、交響樂團）下，於速度彈性、分句語法與音色呈現上有哪些差異？",
      "透過同場不同收音距離的現場錄音對照，如何客觀檢視並修正演奏者在音色、運音法與伴奏平衡上的盲點？",
    ],
    methods: [
      {
        step: "階段一",
        title: "文獻與樂譜分析",
        detail:
          "以 Boosey & Hawkes 樂譜為本，梳理晚期風格、曲式結構與獨奏／伴奏織度關係，標定第一樂章引子、第二樂章歌唱性慢板與第三樂章輪旋曲斷奏等關鍵技術樂段。",
      },
      {
        step: "階段二",
        title: "當代立體聲錄音比較（含後製限制界定）",
        detail:
          "將 Dennis Brain（1956）列為歷史單聲道參照，正式比較鎖定 2005–2022 年三份商業數位立體聲個案：Eric Ruske（2005，室內樂團）、Samuel Seidenberg（2020，廣播交響樂團）與曾韻 Yun Zeng（2022，交響樂團）。考量商業專輯經混音與母帶動態處理，分析將以 Sonic Visualiser 與 Pro Tools 輔助，聚焦受後製干擾較小的速度彈性、分句與運音比較。",
      },
      {
        step: "階段三",
        title: "個人實作與多距離現場收音回饋",
        detail:
          "於排練室與音樂廳同場同步記錄「近場補點」與「廳堂主立體聲」收音，比對不同殘響條件下之相對聽感落差，轉化為日常可操作之自我錄音檢核流程與舞臺調整策略。",
      },
    ],
    outline: [
      "第一章 緒論",
      "第二章 史特勞斯晚期風格與創作背景",
      "第三章 樂曲結構與織度分析",
      "第四章 當代錄音比較與現場收音實作回饋",
      "第五章 演奏詮釋策略與結論",
    ],
    schedule: [
      {
        term: "碩一上",
        plan: "確立主修曲目與文獻蒐集、完成《第二號法國號協奏曲》樂譜與曲式分析，同步投入管弦樂／管樂合奏訓練。",
      },
      {
        term: "碩一下",
        plan: "執行三份當代錄音之速度彈性與詮釋比較分析、進行排練空間多距離收音實作測試，並選修藝術學院／科藝所聲響相關課程。",
      },
      {
        term: "碩二上",
        plan: "完成音樂廳實作錄音比對、撰寫樂曲演奏詮釋報告初稿，並籌備碩士畢業音樂會曲目。",
      },
      {
        term: "碩二下",
        plan: "修訂並通過詮釋報告口試，舉辦碩士畢業音樂會，完整呈現研究成果與舞臺詮釋。",
      },
    ],
    references: [
      "程筑卿（2012）。《理查・史特勞斯第二號法國號協奏曲之樂曲分析與演奏詮釋》。國立臺北藝術大學管絃與擊樂研究所碩士論文。",
      "劉佩穎（2012）。《理查・史特勞斯第二號降 E 大調法國號協奏曲之樂曲分析與詮釋》。國立臺北教育大學音樂學系碩士論文。",
      "梁應婷（2016）。《理查・史特勞斯〈第二號降 E 大調法國號協奏曲〉之作品分析與詮釋》。國立臺灣師範大學音樂學系碩士論文。",
      "Cook, Nicholas, Eric Clarke, Daniel Leech-Wilkinson, and John Rink, eds. The Cambridge Companion to Recorded Music. Cambridge: Cambridge University Press, 2009.",
      "Strauss, Richard. Second Horn Concerto in E-flat major. London: Boosey & Hawkes, 1950.",
      "有聲資料：Eric Ruske / IRIS Chamber Orchestra (Albany Records, 2005)；Samuel Seidenberg / hr-Sinfonieorchester (Pan Classics, 2020)；Yun Zeng / Central Conservatory of Music Symphony Orchestra, Heritage (Beijing Universal Audio and Video Publishing House, 2022)。",
    ],
  },

  experiences: [
    // === 近詳（重點實務經歷） ===
    {
      id: "exp-tpac-audio",
      tier: "recent",
      categoryLabel: "劇場音響實務",
      period: "2026.07",
      title: "「2026 擊思藍盒子」《房間裡的大象》打擊樂劇場",
      org: "臺北表演藝術中心 藍盒子（主辦：北藝中心／製作：財團法人擊樂文教基金會）",
      role: "音響技術執行（掛名製作團隊）",
      bullets: [
        "與音響技術執行團隊（共 3 人）共同參與北藝中心藍盒子進館裝台作業，協助現場 PA 喇叭系統架設。",
        "協助完成演出團隊 IEM（入耳式監聽系統）硬體配置與線路整備，支援打擊樂手於複雜舞臺動線下維持清晰監聽。",
        "配合舞臺監督與製作團隊進度完成排練及正式演出技術支援。",
      ],
    },
    {
      id: "exp-ntch-recording",
      tier: "recent",
      categoryLabel: "古典現場錄音",
      period: "2025–2026",
      title: "國家兩廳院演奏廳 ＆ 校內協奏曲音樂會現場錄音與後製",
      org: "國家兩廳院演奏廳（法曼長笛室內樂團）／ 實踐大學音樂學系",
      role: "隨師參與現場錄音架設與後製",
      bullets: [
        "114 學年度上學期隨副修老師進入國家兩廳院演奏廳，參與法曼長笛室內樂團現場錄音架設與後製，實測舞臺站位對左右聲道平衡與相位的影響。",
        "114 學年度下學期隨師參與實踐大學協奏曲比賽優勝者音樂會（管樂團／管弦樂團）錄音與後製，練習以 Pro Tools 整合 AB／XY 主立體聲與獨奏補點麥克風（Spot-mic）及音量自動化。",
        "2026 年另參與實踐大學《實踐卓越・躍動未來》現場錄音與後製，並協助碩士班師生音樂會現場錄音。",
      ],
    },
    {
      id: "exp-campus-teaching",
      tier: "recent",
      categoryLabel: "校園音樂教學",
      period: "2025–迄今",
      title: "南湖高中等 4 所國小至高中管樂社｜法國號與銅管指導",
      org: "南湖高中管樂社（現任）／ 曾任安康國中、育成中學、新竹二重國小",
      role: "法國號／銅管分部與個別課指導老師",
      bullets: [
        "現任南湖高中管樂社法國號分部指導老師，規劃分部基本功訓練、曲目聲部準備與合奏音準修正。",
        "曾任安康國中法國號個別課、新竹二重國小管樂團法國號分部及育成中學管樂社銅管分部指導老師。",
        "將呼吸支撐、心像排練與錄音檢核概念轉化為不同年齡層學生可執行的練琴步驟。",
      ],
    },

    // === 遠略（其餘公開演出與跨系創作） ===
    {
      id: "exp-ark-symphony",
      tier: "archive",
      categoryLabel: "樂團演出",
      period: "2025.11–2026.12",
      title: "方舟藝術交響樂團系列音樂會（共 4 場）",
      org: "方舟藝術交響樂團",
      summary: "演出《黎明之詩：愛與自由》、《夢境之間》十週年紀念、《霧森漫步》與《天霽之後的極光幻境》共 4 場交響音樂會。",
    },
    {
      id: "exp-guest-symphony",
      tier: "archive",
      categoryLabel: "樂團協演",
      period: "2026.04–2026.10",
      title: "國北教大《貝多芬第九號交響曲》協演 ＆ 國科會開幕典禮",
      org: "國立臺北教育大學 ／ 國科會 ／ 梁文競・薛皓儒指揮音樂會",
      summary: "完成 3 場交響與指揮專場協演（含貝多芬第九號交響曲 3rd Horn）及國科會「2026 臺灣科普環島列車」開幕開場演出。",
    },
    {
      id: "exp-joint-recital",
      tier: "archive",
      categoryLabel: "獨奏與室內樂",
      period: "2026.01",
      title: "沈以婕、余秉錡聯合音樂會（法國號獨奏暨銅管五重奏）",
      org: "實踐大學 F301 音樂廳",
      summary: "聯合主辦並演出 Glière《給法國號與鋼琴的四首小品》Op. 35 等獨奏曲目及銅管五重奏專場。",
    },
    {
      id: "exp-ntso-camp",
      tier: "archive",
      categoryLabel: "交響樂營",
      period: "2025.08",
      title: "2025 國立臺灣交響樂團（NTSO）國際青少年管弦樂營",
      org: "國立臺灣交響樂團（NTSO）",
      summary: "2025 年 8 月 15–24 日完成密集排練並公開演出蕭士塔高維契《第五號交響曲》（1st Horn），獲頒結業證書。",
    },
    {
      id: "exp-youshi-chiayi",
      tier: "archive",
      categoryLabel: "樂團演出",
      period: "2024–2026.08",
      title: "2024 嘉義市國際管樂節室內音樂會 ＆ 幼獅管樂團公演（共 3 場）",
      org: "幼獅管樂團",
      summary: "參與嘉義市國際管樂節《幼獅管樂團 feat. David Langlet》、愛樂葛瑪蘭夏日音樂會及第 49 屆公演。",
    },
    {
      id: "exp-victory-bands",
      tier: "archive",
      categoryLabel: "樂團演出",
      period: "2023–2025.07",
      title: "勝利管樂團 ＆ 勝利交響樂團系列音樂會（共 7 場）",
      org: "勝利管樂團 ／ 勝利交響樂團",
      summary: "連續三年參與 7 場古典與跨界系列音樂會（其中 6 場留存公開 YouTube 演出實況影像）。",
      href: "https://youtu.be/noiSCuIsIRs",
    },
    {
      id: "exp-media-design",
      tier: "archive",
      categoryLabel: "跨系選修實作",
      period: "2024–2025",
      title: "實踐大學媒體傳達設計學系跨系選修實作",
      org: "實踐大學媒體傳達設計學系",
      summary: "選修「數位編輯設計製作」與「錄像實務創作」，獨立完成《CAST AWAY》電影原聲帶封套設計與《Object : A field study》錄像作品。",
      href: "https://youtu.be/ATIR9TJeLVg",
    },
  ],

  education: [
    {
      period: "2023–2027（預計畢業）",
      school: "實踐大學 音樂學系",
      detail: "主修：法國號（師事 王濟揚 助理教授）／ 副修：音響技術（師事 邵柯翰 講師）；跨系選修媒體傳達設計學系課程。",
    },
    {
      period: "2022–2023",
      school: "國立高雄科技大學 化學工程與材料工程系",
      detail: "就讀期間確立法國號演奏志向，翌年以特殊選才跨領域考取實踐大學音樂學系。",
    },
    {
      period: "2022.06 畢業",
      school: "臺北市立松山高級工農職業學校 化工科",
      detail: "於高中管樂社接觸法國號並奠定理工實驗與紀錄基礎。",
    },
  ],

  certificates: [
    {
      period: "2026.06",
      title: "ESO 音樂學苑「2026 Masterclass Festival 大師班音樂節」結業證書",
      issuer: "長榮交響樂團 ESO 音樂學苑｜大師班學員（參與模擬甄選），並參與荷蘭皇家大會堂管弦樂團法國號首席 Katy Woolley《Encouraging Lifelong Healthy Musicianship》專題講座",
    },
    {
      period: "2025.08",
      title: "2025 NTSO 國際青少年管弦樂營結業證書",
      issuer: "國立臺灣交響樂團（2025.08.15–08.24，公開演出蕭士塔高維契《第五號交響曲》）",
    },
    {
      period: "2024.10–2026.06",
      title: "4 場國際交響樂團首席法國號大師班指導紀錄",
      issuer: "柏林愛樂（Stefan Dohr，2024.10）、新加坡交響樂團（Austin Larson，2025.03）、斯德哥爾摩皇家愛樂（Martin Schöpfer，2026.02）、雪梨交響樂團（Samuel Jacobs，2026.06）",
    },
  ],

  awards: [
    { year: "115 學年度", event: "臺北市學生音樂比賽 西區大專組 法國號獨奏", result: "優等", highlight: false },
    { year: "114 學年度", event: "全國學生音樂比賽 大專組 木管五重奏", result: "特優", highlight: true },
    { year: "114 學年度", event: "全國學生音樂比賽 大專組 銅管五重奏", result: "優等", highlight: false },
    { year: "114 學年度", event: "實踐大學音樂學系 日間學制大學部學行成績優良獎學金", result: "獲獎", highlight: false },
    { year: "113 學年度", event: "全國學生音樂比賽 大專組 法國號獨奏", result: "優等", highlight: false },
    { year: "113 學年度", event: "臺北市學生音樂比賽 西區大專組 法國號獨奏", result: "優等第一", highlight: true },
    { year: "113 學年度", event: "全國學生音樂比賽 大專組 銅管五重奏", result: "特優", highlight: true },
    { year: "113 學年度", event: "全國學生音樂比賽 大專組 木管五重奏", result: "優等", highlight: false },
    { year: "113 學年度", event: "實踐大學音樂學系 日間學制大學部學行成績優良獎學金", result: "獲獎", highlight: false },
    { year: "112 學年度", event: "全國學生音樂比賽 大專組 銅管五重奏", result: "特優", highlight: true },
  ],

  skillGroups: [
    {
      code: "01",
      title: "法國號演奏與合奏",
      items: [
        {
          name: "獨奏與跨編制室內樂詮釋（木管／銅管五重奏、法國號三重奏）",
          proof: "連續 3 學年度獲全國賽五重奏特優（銅管 2 次、木管 1 次）及臺北市獨奏優等第一。",
        },
        {
          name: "大型管弦樂與管樂團合奏",
          proof: "累計 27 場公開演出，涵蓋蕭士塔高維契《第五號交響曲》（1st Horn）、貝多芬《第九號交響曲》（3rd Horn）等大型曲目。",
        },
      ],
    },
    {
      code: "02",
      title: "古典現場錄音與劇場音響",
      items: [
        {
          name: "Pro Tools 多軌後製與 AB／XY、Spot-mic 整合",
          proof: "隨師參與國家兩廳院演奏廳與校內協奏曲音樂會現場收音、麥克風擺位觀察與音量自動化後製。",
        },
        {
          name: "劇場現場音響技術執行（PA 喇叭與 IEM 監聽系統）",
          proof: "參與臺北表演藝術中心藍盒子《房間裡的大象》售票製作並掛名音響技術執行。",
        },
      ],
    },
    {
      code: "03",
      title: "跨媒材編輯與錄像實作",
      items: [
        {
          name: "平面編修與錄像實務（Adobe Illustrator / Lightroom）",
          proof: "跨系選修實踐大學媒體傳達設計學系課程，獨立完成原聲帶封套展開設計與個人錄像創作。",
        },
      ],
    },
  ],

  videos: [
    {
      year: "2025.07",
      type: "管樂團實況",
      title: "勝利管樂團《夏日歐亞旋律》音樂會",
      href: "https://youtu.be/noiSCuIsIRs",
    },
    {
      year: "2025.04",
      type: "管樂團實況",
      title: "勝利管樂團《人間四月天・兒時情景》音樂會",
      href: "https://youtu.be/BncMhnwUnmo",
    },
    {
      year: "2024",
      type: "管樂團實況",
      title: "勝利管樂團《哈利波特奇想曲》音樂會",
      href: "https://youtu.be/IKESOoZMvvs",
    },
    {
      year: "2024",
      type: "管樂團實況",
      title: "勝利管樂團《炫技・幻想帕格尼尼》音樂會",
      href: "https://youtu.be/1WHKRdE_Zi4",
    },
    {
      year: "2024",
      type: "交響樂團實況",
      title: "勝利交響樂團《古典・爵士 vs. 宮崎駿》音樂會",
      href: "https://youtu.be/9uvrEDrLlQY",
    },
    {
      year: "2023",
      type: "交響樂團實況",
      title: "勝利交響樂團《我向您致敬》音樂會",
      href: "https://youtu.be/PMIjLy9YzJ0",
    },
    {
      year: "跨系創作",
      type: "錄像實務創作",
      title: "實踐媒傳系選修個人作品《Object : A field study》",
      href: "https://youtu.be/ATIR9TJeLVg",
    },
  ],
});
