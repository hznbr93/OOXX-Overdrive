# OOXX Overdrive V0.17.1
Node.js 20+；npm start，開啟 http://localhost:3000。
Render：將本資料夾內的檔案（public、server.js、package.json）上傳至 GitHub 根目錄，Root Directory 留空，Build Command npm install，Start Command npm start。不要上傳 accounts.json。
首頁提供帳密註冊/登入與遊客；一般配對採固定規則，私人房間採房主建立時的設定。單機設定於開局前選擇。
帳號以 scrypt 加鹽雜湊儲存於 accounts.json；可用 ACCOUNTS_FILE 指向持久化磁碟上的檔案。Render 免費服務的本機檔案不保證跨部署或重啟保留，正式帳號服務需要持久化資料庫或磁碟。登入 session 在記憶體中，重新整理後需要重新登入；遊戲房間同樣暫存。無 email 或密碼復原功能。

V0.13：移除排位模式；回合提示顯示棋子、玩家名稱與操作，使用藍紅色高對比提示。

V0.13：區域與整場結算、雙方同意重賽、重新配對。

V0.14：結算視窗主色依獲勝方（O 藍、X 紅），比分固定 O 藍 X 紅，和局中性色。

V0.15：滿版動態主選單、左側文字選單、右上帳號功能、線上與單機子選單共用背景。

V0.16：統一全站深色紅藍美術，七種道具改為內嵌 SVG 圖示，保留遊戲規則與伺服器。

V0.17：七種技能與棋子、回合、區域勝利及結算動畫。伺服器引擎提供帶序號的事件，客戶端依序播放並暫停本地輸入；支援減少動態效果設定。

V0.17.1：五連線動畫改用棋盤內 SVG，依實際勝利棋子中心定位，並隨棋盤尺寸更新。

## V0.18
原創 Web Audio API 電子音效；七種技能、棋子操作、回合、配對、結算和選單。音量設定保存在 localStorage。首次互動解鎖音訊；無背景音樂。


## V0.18.1
- 修正伺服器未提供 audio.js 的問題。
- 試聽等待 AudioContext 啟動完成。

## V0.19
- 原創 96 BPM 科幻氛圍電子背景音樂，16 小節循環，首頁與對戰連續播放。
- 新增背景音樂獨立音量，預設 35%，沿用既有音量設定。
- 硬幣改為非諧波金屬共振、彈起及落地彈跳音，與翻轉動畫時間對應。
- 背景音樂在首次互動啟動，頁面隱藏時停止排程。

## V0.19.1
- Master gain ceiling 0.65 → 2.6 (+12 dB before compression); music bus ×1.4.
- Faster peak compression and soft output ceiling; existing settings retained.
- No gameplay changes.

## V0.19.2
- 硬幣翻轉使用中性銀色，落定才顯示陣營色。
- 強化硬幣高頻非諧波金屬共振與落地彈跳聲。

## V0.20
- 首頁新手教學：六課獨立互動練習及七種技能圖鑑/試聽。
- 主音訊前級增益 2.6 → 5.2（+6.02 dB），保留音量比例及峰值限制。
