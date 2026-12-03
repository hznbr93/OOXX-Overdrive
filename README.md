# OOXX Overdrive V0.9 Online

本機測試：安裝 Node.js 20 以上，解壓縮後在專案資料夾執行 `npm start`，開啟 http://localhost:3000 ，用兩個瀏覽器視窗測試快速配對或私人房間。

公開部署：將此資料夾內的 package.json、server.js、public 資料夾上傳至 GitHub 新 repository 的根目錄。到 https://dashboard.render.com/ 建立 Web Service，連接該 repository，Runtime 選 Node，Build Command 填 `npm install`，Start Command 填 `npm start`，Instance Type 選 Free（若可用），部署完成後分享 Render 顯示的 onrender.com 網址。不要使用 Static Site。

線上對局固定六回合壽命、道具等權重；本機模式可調參數。伺服器保存對局及驗證操作，瀏覽器每 500ms 查詢狀態。對戰中主動退出或斷線超過兩分鐘會判負，對手可取得結算結果；等待中退出則取消房間；不支援重新連線、線上重賽或永久戰績。免費服務休眠或重啟會清除記憶體中的對局。

V0.7：修正擴張後小棋盤尺寸，所有格子固定正方形並等比例縮放。

V0.8：棋子、道具及壽命數字脫離格子排版；固定正方形。

V0.9：新增線上退出、投降確認及伺服器判負；結束後返回本機主畫面。

V0.10：新增單機電腦對戰。玩家 O、電腦 X，先手由引擎隨機決定；電腦使用棋盤局勢評估，支援選區、放棋、滑動及道具。沿用本機測試設定。
