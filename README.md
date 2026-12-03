# OOXX Overdrive V0.17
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
