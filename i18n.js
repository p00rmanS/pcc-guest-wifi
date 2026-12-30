/* ==========================================================================
   PCC Guest Wi-Fi — Captive Portal Landing Page
   Client-side translation dictionaries and language switching.
   Vanilla JS. No external libraries, no eval, no inline scripts.

   HOW TO ADD OR EDIT A LANGUAGE
   --------------------------------------------------------------
   1. Add/edit a block in TRANSLATIONS below, keyed by a language code.
   2. Add a matching entry in LOCALE_TAGS (used for formatting the
      "Session ends around" clock via the browser's built-in Intl API —
      no external date/time library needed).
   3. Add a button in index.html's `.lang-switch` group:
        <button type="button" class="lang-switch__btn" data-lang="XX"
                aria-pressed="false">Native Language Name</button>
      (Language names are NOT translated — each button always shows its
      own language's native name, matching convention everywhere else.)
   4. Every key used by an English string should exist in every other
      language's block. Missing keys silently fall back to the English
      string (see t() below), so the page never shows a blank label,
      but untranslated languages should still be filled in properly
      before publishing.

   TRANSLATION QUALITY NOTE FOR PCC LEGAL / MARKETING
   --------------------------------------------------------------
   The ja/ko/zh/es translations below (including the Terms of Use
   clauses) are machine-assisted drafts, not certified legal
   translations. The English Terms of Use is already flagged in the UI
   as a draft requiring Legal/Privacy/MIS/Marketing approval; the same
   applies to every translated version, plus an additional professional
   translation review pass. Each non-English Terms view shows an extra
   on-page notice pointing this out (see applyTranslations below) —
   leave that notice in place until a certified translation is approved.
   ========================================================================== */

(function () {
  "use strict";

  var TRANSLATIONS = {
    en: {
      "lang.switcherLabel": "Select language",
      "hero.title": "Welcome to PCC Guest Wi-Fi",
      "hero.subtitle": "Enjoy complimentary internet access during your visit.",
      "welcome.text": "Experience the spirit of Polynesia through culture, hospitality, and genuine aloha.",
      "promo.heading": "Continue Your PCC Journey",
      "promo.text": "Discover island-inspired dining, island shopping, live entertainment, and cultural activities across our villages. Check the day's schedule for canoe pageants, workshops, and evening shows happening during your visit.",
      "promo.button": "Explore PCC",
      "common.newTab": " (opens in a new tab)",
      "info.heading": "Connection Information",
      "info.item1": "Complimentary internet access for PCC guests.",
      "info.item2": "Access may be time-limited per session.",
      "info.item3": "Bandwidth may be managed to ensure fair access for all guests.",
      "terms.heading": "Guest Wi-Fi Terms of Use",
      "terms.draftflag": "DRAFT — this wording requires review and approval by PCC Legal, Privacy, MIS, and Marketing before publication.",
      "terms.translationNotice": "This translation is machine-assisted and has not been professionally reviewed. The English version is authoritative until a certified translation is approved by PCC Legal.",
      "terms.scrollAriaLabel": "Guest Wi-Fi Terms of Use, scrollable",
      "terms.1.label": "Lawful use.",
      "terms.1.text": "This network is provided for lawful, appropriate use consistent with the values of the Polynesian Cultural Center. Guests agree not to use the network for any unlawful, harmful, or inappropriate purpose.",
      "terms.2.label": "No unauthorized access.",
      "terms.2.text": "Guests may not attempt to access, scan, probe, or interfere with other devices, systems, or network infrastructure connected to this Wi-Fi.",
      "terms.3.label": "No malicious activity.",
      "terms.3.text": "Introducing malware, viruses, or other harmful code, and engaging in abuse, fraud, or transmission of illegal content, is strictly prohibited.",
      "terms.4.label": "Service availability.",
      "terms.4.text": "This Guest Wi-Fi is provided on an \"as available\" basis. PCC does not guarantee uninterrupted availability or any specific connection speed.",
      "terms.5.label": "Guest responsibility.",
      "terms.5.text": "Guests are solely responsible for the security of their own devices, accounts, and data while using this network.",
      "terms.6.label": "Restriction and termination.",
      "terms.6.text": "PCC may restrict, suspend, or terminate a guest's network access at any time for security, operational, or policy reasons.",
      "terms.7.label": "Limited technical information.",
      "terms.7.text": "Limited technical connection information (such as device identifiers and session timestamps) may be processed solely for network operation, security, and troubleshooting purposes.",
      "terms.8.label": "Fair use.",
      "terms.8.text": "Bandwidth may be limited per device or session to maintain fair access for all guests.",
      "connect.heading": "Connect to Wi-Fi",
      "connect.promptText": "Review and accept the Guest Wi-Fi Terms of Use to get connected.",
      "connect.openTerms": "Connect to Wi-Fi",
      "connect.checkboxLabel": "I have read and agree to the Guest Wi-Fi Terms of Use.",
      "connect.error": "Please read and agree to the Terms of Use before connecting.",
      "connect.button": "Accept and Connect",
      "terms.dialogClose": "Close",
      "connected.redirecting": "Redirecting to {host} in {sec}s…",
      "connected.continueNow": "Continue Now",
      "connected.heading": "You're Connected",
      "connected.text": "Enjoy your complimentary PCC Guest Wi-Fi.",
      "connected.timeRemaining": "Time remaining:",
      "connected.sessionEnds": "Session ends around",
      "connected.approxNote": "times shown are approximate and subject to PCC network policy.",
      "connected.expired": "Your Wi-Fi session has ended. Please reconnect, or visit the front desk for assistance.",
      "connected.reconnect": "Reconnect",
      "connected.titleSuffix": "left",
      "status.demoAccepted": "Demo accepted. Controller integration is still required.",
      "status.connecting": "Connecting...",
      "social.heading": "Follow & Review Us",
      "social.followHeading": "Follow",
      "social.reviewHeading": "Leave a Review",
      "social.follow.facebook": "Follow us on Facebook",
      "social.follow.instagram": "Follow us on Instagram",
      "social.follow.x": "Follow us on X",
      "social.review.google": "Leave a review on Google",
      "social.review.tripadvisor": "Leave a review on Tripadvisor",
      "social.review.yelp": "Leave a review on Yelp",
      "social.review.trustpilot": "Leave a review on Trustpilot",
      "quicklinks.heading": "Plan Your Visit",
      "quicklinks.hours": "Hours of Operation",
      "quicklinks.parking": "Directions & Parking",
      "quicklinks.villages": "Island Villages",
      "quicklinks.tickets": "Ticket Information",
      "quicklinks.guestServices": "Guest Services",
      "quicklinks.accessibility": "Accessibility",
      "quicklinks.customerCareLabel": "Customer Care:",
      "connected.getApp": "Get the PCC App",
      "footer.privacyPolicy": "Privacy Policy",
      "footer.reportAbuse": "Report Network Abuse",
      "footer.copyright": "© 2026 Polynesian Cultural Center. All rights reserved.",
      "footer.note": "Guest access may be monitored and managed according to PCC policy."
    },

    ja: {
      "lang.switcherLabel": "言語を選択",
      "hero.title": "PCCゲスト用Wi-Fiへようこそ",
      "hero.subtitle": "ご滞在中は無料インターネットをご利用いただけます。",
      "welcome.text": "文化とおもてなし、そして本物のアロハの精神を通じて、ポリネシアを体感してください。",
      "promo.heading": "PCCでの体験をもっと楽しむ",
      "promo.text": "島の風味豊かなお食事やショッピング、ライブエンターテインメント、各村での文化体験をお楽しみください。カヌーページェントやワークショップ、夜のショーのスケジュールもぜひご確認ください。",
      "promo.button": "PCCを見る",
      "common.newTab": "（新しいタブで開きます）",
      "info.heading": "接続に関する情報",
      "info.item1": "PCCゲストの皆様に無料インターネットを提供しています。",
      "info.item2": "1回のセッションでご利用いただける時間には制限がある場合があります。",
      "info.item3": "すべてのゲストが公平にご利用いただけるよう、帯域幅を管理する場合があります。",
      "terms.heading": "ゲスト用Wi-Fi利用規約",
      "terms.draftflag": "草案 — この文言は公開前にPCCの法務、プライバシー、MIS、マーケティング各部門による確認と承認が必要です。",
      "terms.translationNotice": "この翻訳は機械支援によるものであり、専門家によるレビューは行われていません。正式な翻訳がPCC法務部により承認されるまでは、英語版が正本となります。",
      "terms.scrollAriaLabel": "ゲスト用Wi-Fi利用規約（スクロール可能）",
      "terms.1.label": "適法な利用。",
      "terms.1.text": "本ネットワークは、ポリネシアン・カルチャー・センターの理念に沿った、適法かつ適切な利用のために提供されます。ゲストは、違法、有害、または不適切な目的でネットワークを利用しないことに同意するものとします。",
      "terms.2.label": "不正アクセスの禁止。",
      "terms.2.text": "ゲストは、本Wi-Fiに接続された他のデバイス、システム、またはネットワークインフラへのアクセス、スキャン、探査、または妨害を試みてはなりません。",
      "terms.3.label": "悪意ある行為の禁止。",
      "terms.3.text": "マルウェア、ウイルス、その他の有害なコードの持ち込み、また不正行為、詐欺、違法なコンテンツの送信は固く禁じられています。",
      "terms.4.label": "サービスの提供状況。",
      "terms.4.text": "本ゲスト用Wi-Fiは「現状有姿」で提供されます。PCCは、継続的な利用可能性や特定の通信速度を保証するものではありません。",
      "terms.5.label": "ゲストの責任。",
      "terms.5.text": "本ネットワークのご利用中、ご自身のデバイス、アカウント、データのセキュリティについては、ゲストご自身の責任となります。",
      "terms.6.label": "利用の制限および停止。",
      "terms.6.text": "PCCは、セキュリティ、運用上、またはポリシー上の理由により、いつでもゲストのネットワークアクセスを制限、停止、または終了することがあります。",
      "terms.7.label": "限定的な技術情報の取り扱い。",
      "terms.7.text": "デバイス識別子やセッションのタイムスタンプなど、限定的な技術的接続情報は、ネットワークの運用、セキュリティ、およびトラブルシューティングの目的にのみ処理される場合があります。",
      "terms.8.label": "公平な利用。",
      "terms.8.text": "すべてのゲストが公平にご利用いただけるよう、デバイスまたはセッションごとに帯域幅が制限される場合があります。",
      "connect.heading": "Wi-Fiに接続する",
      "connect.promptText": "ゲスト用Wi-Fi利用規約をご確認・同意のうえ、接続してください。",
      "connect.openTerms": "Wi-Fiに接続する",
      "connect.checkboxLabel": "ゲスト用Wi-Fi利用規約を読み、同意します。",
      "connect.error": "接続する前に、利用規約をお読みいただき、同意してください。",
      "connect.button": "同意して接続",
      "terms.dialogClose": "閉じる",
      "connected.redirecting": "{sec}秒後に{host}へ移動します…",
      "connected.continueNow": "今すぐ進む",
      "connected.heading": "接続されました",
      "connected.text": "PCCの無料ゲスト用Wi-Fiをお楽しみください。",
      "connected.timeRemaining": "残り時間：",
      "connected.sessionEnds": "セッション終了予定時刻：",
      "connected.approxNote": "表示される時間は目安であり、PCCのネットワークポリシーにより変更される場合があります。",
      "connected.expired": "Wi-Fiセッションが終了しました。再接続いただくか、フロントデスクまでお問い合わせください。",
      "connected.reconnect": "再接続",
      "connected.titleSuffix": "残り",
      "status.demoAccepted": "デモを受け付けました。コントローラーとの連携が別途必要です。",
      "status.connecting": "接続中...",
      "social.heading": "フォロー＆レビュー",
      "social.followHeading": "フォローする",
      "social.reviewHeading": "レビューを書く",
      "social.follow.facebook": "Facebookでフォローする",
      "social.follow.instagram": "Instagramでフォローする",
      "social.follow.x": "Xでフォローする",
      "social.review.google": "Googleでレビューを書く",
      "social.review.tripadvisor": "Tripadvisorでレビューを書く",
      "social.review.yelp": "Yelpでレビューを書く",
      "social.review.trustpilot": "Trustpilotでレビューを書く",
      "quicklinks.heading": "ご来園の計画",
      "quicklinks.hours": "営業時間",
      "quicklinks.parking": "アクセス・駐車場",
      "quicklinks.villages": "アイランド・ビレッジ",
      "quicklinks.tickets": "チケット情報",
      "quicklinks.guestServices": "ゲストサービス",
      "quicklinks.accessibility": "アクセシビリティ",
      "quicklinks.customerCareLabel": "カスタマーケア：",
      "connected.getApp": "PCCアプリを入手する",
      "footer.privacyPolicy": "プライバシーポリシー",
      "footer.reportAbuse": "ネットワークの不正利用を報告する",
      "footer.copyright": "© 2026 Polynesian Cultural Center. All rights reserved.",
      "footer.note": "ゲストのご利用状況は、PCCのポリシーに基づき監視・管理される場合があります。"
    },

    ko: {
      "lang.switcherLabel": "언어 선택",
      "hero.title": "PCC 게스트 Wi-Fi에 오신 것을 환영합니다",
      "hero.subtitle": "방문 기간 동안 무료 인터넷을 이용하실 수 있습니다.",
      "welcome.text": "문화와 환대, 그리고 진정한 알로하 정신을 통해 폴리네시아를 경험해 보세요.",
      "promo.heading": "PCC에서의 여정을 계속하세요",
      "promo.text": "섬 특유의 다이닝과 쇼핑, 라이브 공연, 각 마을의 문화 체험을 만나보세요. 카누 퍼레이드, 워크숍, 저녁 공연 일정도 확인해 보세요.",
      "promo.button": "PCC 둘러보기",
      "common.newTab": " (새 탭에서 열림)",
      "info.heading": "연결 안내",
      "info.item1": "PCC 게스트를 위한 무료 인터넷을 제공합니다.",
      "info.item2": "세션당 이용 시간이 제한될 수 있습니다.",
      "info.item3": "모든 게스트에게 공정한 이용 환경을 제공하기 위해 대역폭이 관리될 수 있습니다.",
      "terms.heading": "게스트 Wi-Fi 이용약관",
      "terms.draftflag": "초안 — 이 문구는 게시 전에 PCC 법무, 개인정보보호, MIS, 마케팅 부서의 검토 및 승인이 필요합니다.",
      "terms.translationNotice": "본 번역은 기계 지원으로 작성되었으며 전문 검수를 거치지 않았습니다. PCC 법무팀이 정식 번역을 승인하기 전까지는 영어 버전이 기준이 됩니다.",
      "terms.scrollAriaLabel": "게스트 Wi-Fi 이용약관, 스크롤 가능",
      "terms.1.label": "합법적인 이용.",
      "terms.1.text": "본 네트워크는 폴리네시안 문화센터의 가치에 부합하는 합법적이고 적절한 용도로 제공됩니다. 게스트는 불법적이거나 유해하거나 부적절한 목적으로 네트워크를 이용하지 않는 데 동의합니다.",
      "terms.2.label": "무단 접근 금지.",
      "terms.2.text": "게스트는 본 Wi-Fi에 연결된 다른 기기, 시스템 또는 네트워크 인프라에 접근, 스캔, 탐색 또는 방해를 시도해서는 안 됩니다.",
      "terms.3.label": "악의적인 행위 금지.",
      "terms.3.text": "악성코드, 바이러스 또는 기타 유해한 코드를 유입하거나 남용, 사기, 불법 콘텐츠 전송 행위는 엄격히 금지됩니다.",
      "terms.4.label": "서비스 제공 현황.",
      "terms.4.text": "본 게스트 Wi-Fi는 \"이용 가능한 상태\"로 제공됩니다. PCC는 중단 없는 서비스나 특정 연결 속도를 보장하지 않습니다.",
      "terms.5.label": "게스트의 책임.",
      "terms.5.text": "본 네트워크 이용 중 자신의 기기, 계정 및 데이터의 보안에 대한 책임은 전적으로 게스트 본인에게 있습니다.",
      "terms.6.label": "제한 및 종료.",
      "terms.6.text": "PCC는 보안, 운영 또는 정책상의 이유로 언제든지 게스트의 네트워크 접근을 제한, 정지 또는 종료할 수 있습니다.",
      "terms.7.label": "제한된 기술 정보.",
      "terms.7.text": "기기 식별자 및 세션 타임스탬프와 같은 제한된 기술적 연결 정보는 네트워크 운영, 보안 및 문제 해결 목적으로만 처리될 수 있습니다.",
      "terms.8.label": "공정 이용.",
      "terms.8.text": "모든 게스트에게 공정한 접근을 제공하기 위해 기기 또는 세션별로 대역폭이 제한될 수 있습니다.",
      "connect.heading": "Wi-Fi에 연결",
      "connect.promptText": "게스트 Wi-Fi 이용약관을 확인하고 동의하시면 연결됩니다.",
      "connect.openTerms": "Wi-Fi에 연결",
      "connect.checkboxLabel": "게스트 Wi-Fi 이용약관을 읽었으며 이에 동의합니다.",
      "connect.error": "연결하기 전에 이용약관을 읽고 동의해 주세요.",
      "connect.button": "동의하고 연결하기",
      "terms.dialogClose": "닫기",
      "connected.redirecting": "{sec}초 후 {host}(으)로 이동합니다…",
      "connected.continueNow": "지금 이동",
      "connected.heading": "연결되었습니다",
      "connected.text": "PCC 무료 게스트 Wi-Fi를 즐겨보세요.",
      "connected.timeRemaining": "남은 시간:",
      "connected.sessionEnds": "세션 종료 예정 시간:",
      "connected.approxNote": "표시된 시간은 예상 시간이며 PCC 네트워크 정책에 따라 달라질 수 있습니다.",
      "connected.expired": "Wi-Fi 세션이 종료되었습니다. 다시 연결하시거나 프런트 데스크에 문의해 주세요.",
      "connected.reconnect": "다시 연결",
      "connected.titleSuffix": "남음",
      "status.demoAccepted": "데모가 수락되었습니다. 컨트롤러 연동이 아직 필요합니다.",
      "status.connecting": "연결 중...",
      "social.heading": "팔로우 & 리뷰 남기기",
      "social.followHeading": "팔로우하기",
      "social.reviewHeading": "리뷰 남기기",
      "social.follow.facebook": "Facebook에서 팔로우하기",
      "social.follow.instagram": "Instagram에서 팔로우하기",
      "social.follow.x": "X에서 팔로우하기",
      "social.review.google": "Google에 리뷰 남기기",
      "social.review.tripadvisor": "Tripadvisor에 리뷰 남기기",
      "social.review.yelp": "Yelp에 리뷰 남기기",
      "social.review.trustpilot": "Trustpilot에 리뷰 남기기",
      "quicklinks.heading": "방문 계획하기",
      "quicklinks.hours": "운영 시간",
      "quicklinks.parking": "오시는 길 및 주차",
      "quicklinks.villages": "아일랜드 빌리지",
      "quicklinks.tickets": "티켓 정보",
      "quicklinks.guestServices": "게스트 서비스",
      "quicklinks.accessibility": "접근성 안내",
      "quicklinks.customerCareLabel": "고객 지원:",
      "connected.getApp": "PCC 앱 다운로드",
      "footer.privacyPolicy": "개인정보 처리방침",
      "footer.reportAbuse": "네트워크 오남용 신고",
      "footer.copyright": "© 2026 Polynesian Cultural Center. All rights reserved.",
      "footer.note": "게스트의 이용 현황은 PCC 정책에 따라 모니터링 및 관리될 수 있습니다."
    },

    zh: {
      "lang.switcherLabel": "选择语言",
      "hero.title": "欢迎使用PCC访客Wi-Fi",
      "hero.subtitle": "在您访问期间，尽享免费网络连接。",
      "welcome.text": "通过文化、热情款待与真诚的Aloha精神，感受波利尼西亚的魅力。",
      "promo.heading": "继续您的PCC之旅",
      "promo.text": "探索岛屿风味餐饮、特色购物、现场娱乐表演，以及各村落的文化体验活动。请查看当日日程，了解独木舟巡游、工作坊和夜间表演的时间安排。",
      "promo.button": "探索PCC",
      "common.newTab": "（在新标签页中打开）",
      "info.heading": "连接信息",
      "info.item1": "为PCC访客提供免费网络连接。",
      "info.item2": "每次会话的使用时间可能受到限制。",
      "info.item3": "为确保所有访客的公平使用，网络带宽可能受到管理。",
      "terms.heading": "访客Wi-Fi使用条款",
      "terms.draftflag": "草案 — 此文本在发布前需经PCC法务、隐私、信息技术（MIS）及市场部门审核批准。",
      "terms.translationNotice": "本翻译由机器辅助完成，尚未经过专业审校。在PCC法务部批准正式翻译版本之前，应以英文版本为准。",
      "terms.scrollAriaLabel": "访客Wi-Fi使用条款，可滚动查看",
      "terms.1.label": "合法使用。",
      "terms.1.text": "本网络仅供符合波利尼西亚文化中心价值观的合法、适当用途使用。访客同意不将本网络用于任何非法、有害或不当目的。",
      "terms.2.label": "禁止未经授权的访问。",
      "terms.2.text": "访客不得尝试访问、扫描、探测或干扰连接至本Wi-Fi的其他设备、系统或网络基础设施。",
      "terms.3.label": "禁止恶意行为。",
      "terms.3.text": "严禁引入恶意软件、病毒或其他有害代码，亦严禁从事滥用、欺诈或传播非法内容等行为。",
      "terms.4.label": "服务可用性。",
      "terms.4.text": "本访客Wi-Fi按“现状”提供。PCC不保证服务不间断，也不保证任何特定的连接速度。",
      "terms.5.label": "访客责任。",
      "terms.5.text": "在使用本网络期间，访客应自行负责保护其设备、账户及数据的安全。",
      "terms.6.label": "限制与终止。",
      "terms.6.text": "出于安全、运营或政策方面的原因，PCC可能随时限制、暂停或终止访客的网络访问权限。",
      "terms.7.label": "有限技术信息的处理。",
      "terms.7.text": "系统可能仅出于网络运营、安全及故障排查目的，处理有限的技术性连接信息（如设备标识符及会话时间戳）。",
      "terms.8.label": "公平使用。",
      "terms.8.text": "为维护所有访客的公平使用，可能会对每台设备或每次会话的带宽进行限制。",
      "connect.heading": "连接Wi-Fi",
      "connect.promptText": "请查看并同意《访客Wi-Fi使用条款》以完成连接。",
      "connect.openTerms": "连接Wi-Fi",
      "connect.checkboxLabel": "我已阅读并同意《访客Wi-Fi使用条款》。",
      "connect.error": "请先阅读并同意使用条款，然后再连接。",
      "connect.button": "同意并连接",
      "terms.dialogClose": "关闭",
      "connected.redirecting": "{sec}秒后将跳转至{host}…",
      "connected.continueNow": "立即前往",
      "connected.heading": "已连接",
      "connected.text": "尽享PCC免费访客Wi-Fi。",
      "connected.timeRemaining": "剩余时间：",
      "connected.sessionEnds": "会话预计结束时间：",
      "connected.approxNote": "所显示时间为预估值，实际以PCC网络政策为准。",
      "connected.expired": "您的Wi-Fi会话已结束。请重新连接，或前往前台寻求帮助。",
      "connected.reconnect": "重新连接",
      "connected.titleSuffix": "剩余",
      "status.demoAccepted": "演示已接受。仍需完成控制器集成。",
      "status.connecting": "连接中...",
      "social.heading": "关注与评价我们",
      "social.followHeading": "关注我们",
      "social.reviewHeading": "撰写评价",
      "social.follow.facebook": "在Facebook上关注我们",
      "social.follow.instagram": "在Instagram上关注我们",
      "social.follow.x": "在X上关注我们",
      "social.review.google": "在Google上撰写评价",
      "social.review.tripadvisor": "在Tripadvisor上撰写评价",
      "social.review.yelp": "在Yelp上撰写评价",
      "social.review.trustpilot": "在Trustpilot上撰写评价",
      "quicklinks.heading": "规划您的行程",
      "quicklinks.hours": "营业时间",
      "quicklinks.parking": "路线与停车",
      "quicklinks.villages": "岛屿村落",
      "quicklinks.tickets": "门票信息",
      "quicklinks.guestServices": "访客服务",
      "quicklinks.accessibility": "无障碍服务",
      "quicklinks.customerCareLabel": "客户服务：",
      "connected.getApp": "获取PCC应用",
      "footer.privacyPolicy": "隐私政策",
      "footer.reportAbuse": "举报网络滥用",
      "footer.copyright": "© 2026 Polynesian Cultural Center. All rights reserved.",
      "footer.note": "访客的网络使用情况可能会根据PCC政策进行监控与管理。"
    },

    es: {
      "lang.switcherLabel": "Seleccionar idioma",
      "hero.title": "Bienvenido al Wi-Fi para Visitantes de PCC",
      "hero.subtitle": "Disfrute de acceso a internet de cortesía durante su visita.",
      "welcome.text": "Viva el espíritu de la Polinesia a través de la cultura, la hospitalidad y el aloha genuino.",
      "promo.heading": "Continúe su experiencia en PCC",
      "promo.text": "Descubra gastronomía de inspiración isleña, tiendas, entretenimiento en vivo y actividades culturales en nuestras aldeas. Consulte el horario del día para desfiles de canoas, talleres y espectáculos nocturnos durante su visita.",
      "promo.button": "Explorar PCC",
      "common.newTab": " (se abre en una pestaña nueva)",
      "info.heading": "Información de conexión",
      "info.item1": "Acceso a internet de cortesía para visitantes de PCC.",
      "info.item2": "El acceso puede tener un tiempo limitado por sesión.",
      "info.item3": "El ancho de banda puede administrarse para garantizar un acceso justo a todos los visitantes.",
      "terms.heading": "Términos de uso del Wi-Fi para visitantes",
      "terms.draftflag": "BORRADOR — este texto requiere revisión y aprobación de los departamentos Legal, Privacidad, MIS y Marketing de PCC antes de su publicación.",
      "terms.translationNotice": "Esta traducción fue asistida por máquina y no ha sido revisada profesionalmente. La versión en inglés es la autoritativa hasta que el Departamento Legal de PCC apruebe una traducción certificada.",
      "terms.scrollAriaLabel": "Términos de uso del Wi-Fi para visitantes, con desplazamiento",
      "terms.1.label": "Uso lícito.",
      "terms.1.text": "Esta red se ofrece para un uso lícito y apropiado, conforme a los valores del Polynesian Cultural Center. Los visitantes se comprometen a no utilizar la red para fines ilegales, dañinos o inapropiados.",
      "terms.2.label": "Acceso no autorizado.",
      "terms.2.text": "Los visitantes no deben intentar acceder, escanear, sondear ni interferir con otros dispositivos, sistemas o infraestructura de red conectados a este Wi-Fi.",
      "terms.3.label": "Actividad maliciosa.",
      "terms.3.text": "Está estrictamente prohibido introducir malware, virus u otro código dañino, así como participar en abuso, fraude o transmisión de contenido ilegal.",
      "terms.4.label": "Disponibilidad del servicio.",
      "terms.4.text": "Este Wi-Fi para visitantes se ofrece \"según disponibilidad\". PCC no garantiza disponibilidad ininterrumpida ni una velocidad de conexión específica.",
      "terms.5.label": "Responsabilidad del visitante.",
      "terms.5.text": "Los visitantes son los únicos responsables de la seguridad de sus propios dispositivos, cuentas y datos mientras utilizan esta red.",
      "terms.6.label": "Restricción y finalización.",
      "terms.6.text": "PCC puede restringir, suspender o finalizar el acceso a la red de un visitante en cualquier momento por motivos de seguridad, operativos o de política.",
      "terms.7.label": "Información técnica limitada.",
      "terms.7.text": "Cierta información técnica de conexión (como identificadores de dispositivo y marcas de tiempo de sesión) puede procesarse únicamente para la operación, seguridad y solución de problemas de la red.",
      "terms.8.label": "Uso justo.",
      "terms.8.text": "El ancho de banda puede limitarse por dispositivo o sesión para mantener un acceso justo a todos los visitantes.",
      "connect.heading": "Conectarse al Wi-Fi",
      "connect.promptText": "Revise y acepte los Términos de uso del Wi-Fi para visitantes para conectarse.",
      "connect.openTerms": "Conectarse al Wi-Fi",
      "connect.checkboxLabel": "He leído y acepto los Términos de uso del Wi-Fi para visitantes.",
      "connect.error": "Por favor, lea y acepte los Términos de uso antes de conectarse.",
      "connect.button": "Aceptar y conectar",
      "terms.dialogClose": "Cerrar",
      "connected.redirecting": "Redirigiendo a {host} en {sec}s…",
      "connected.continueNow": "Continuar ahora",
      "connected.heading": "Está conectado",
      "connected.text": "Disfrute de su Wi-Fi de cortesía de PCC.",
      "connected.timeRemaining": "Tiempo restante:",
      "connected.sessionEnds": "La sesión finaliza alrededor de las",
      "connected.approxNote": "los tiempos mostrados son aproximados y están sujetos a la política de red de PCC.",
      "connected.expired": "Su sesión de Wi-Fi ha finalizado. Vuelva a conectarse o visite la recepción para obtener ayuda.",
      "connected.reconnect": "Reconectar",
      "connected.titleSuffix": "restante",
      "status.demoAccepted": "Demostración aceptada. Aún se requiere la integración con el controlador.",
      "status.connecting": "Conectando...",
      "social.heading": "Síganos y déjenos su opinión",
      "social.followHeading": "Síganos",
      "social.reviewHeading": "Deje una reseña",
      "social.follow.facebook": "Síganos en Facebook",
      "social.follow.instagram": "Síganos en Instagram",
      "social.follow.x": "Síganos en X",
      "social.review.google": "Deje una reseña en Google",
      "social.review.tripadvisor": "Deje una reseña en Tripadvisor",
      "social.review.yelp": "Deje una reseña en Yelp",
      "social.review.trustpilot": "Deje una reseña en Trustpilot",
      "quicklinks.heading": "Planifique su visita",
      "quicklinks.hours": "Horario de operación",
      "quicklinks.parking": "Direcciones y estacionamiento",
      "quicklinks.villages": "Aldeas insulares",
      "quicklinks.tickets": "Información de boletos",
      "quicklinks.guestServices": "Servicios para visitantes",
      "quicklinks.accessibility": "Accesibilidad",
      "quicklinks.customerCareLabel": "Atención al cliente:",
      "connected.getApp": "Obtenga la app de PCC",
      "footer.privacyPolicy": "Política de privacidad",
      "footer.reportAbuse": "Reportar uso indebido de la red",
      "footer.copyright": "© 2026 Polynesian Cultural Center. Todos los derechos reservados.",
      "footer.note": "El acceso de visitantes puede ser supervisado y administrado conforme a la política de PCC."
    }
  };

  var LOCALE_TAGS = {
    en: "en-US",
    ja: "ja-JP",
    ko: "ko-KR",
    zh: "zh-CN",
    es: "es-US"
  };

  var DEFAULT_LANG = "en";
  var currentLang = DEFAULT_LANG;

  function t(key) {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    if (dict[key] !== undefined) {
      return dict[key];
    }
    return TRANSLATIONS[DEFAULT_LANG][key] !== undefined
      ? TRANSLATIONS[DEFAULT_LANG][key]
      : key;
  }

  function getLang() {
    return currentLang;
  }

  function getLocaleTag() {
    return LOCALE_TAGS[currentLang] || LOCALE_TAGS[DEFAULT_LANG];
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      el.textContent = t(el.getAttribute("data-i18n"));
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var ariaEl = ariaNodes[j];
      ariaEl.setAttribute("aria-label", t(ariaEl.getAttribute("data-i18n-aria")));
    }

    // Show the "this translation is unreviewed" notice only when a
    // non-English language is active.
    var noticeEls = document.querySelectorAll("[data-i18n-translation-notice]");
    for (var k = 0; k < noticeEls.length; k++) {
      noticeEls[k].hidden = currentLang === DEFAULT_LANG;
    }

    var buttons = document.querySelectorAll(".lang-switch__btn");
    for (var b = 0; b < buttons.length; b++) {
      var isActive = buttons[b].getAttribute("data-lang") === currentLang;
      buttons[b].setAttribute("aria-pressed", String(isActive));
    }
  }

  function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) {
      return;
    }
    currentLang = lang;
    applyTranslations();
  }

  function init() {
    var buttons = document.querySelectorAll(".lang-switch__btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        setLanguage(event.currentTarget.getAttribute("data-lang"));
      });
    }
    applyTranslations();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.PCC_I18N = {
    t: t,
    getLang: getLang,
    getLocaleTag: getLocaleTag,
    setLanguage: setLanguage
  };
})();
