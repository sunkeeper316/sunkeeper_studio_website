# Sunkeeper Studio Website

本專案使用 Vue 3 與 Vite 開發。

## 開啟 Web 版本

請先確認電腦已安裝 [Node.js](https://nodejs.org/)，接著在專案根目錄執行：

```bash
npm install
npm run dev
```

啟動成功後，在瀏覽器開啟終端機顯示的網址，預設為：

```text
http://localhost:5173
```

### Web 寬版排版

使用平板或電腦開啟網站時，系統會依照螢幕寬度自動切換成 Web 雙欄排版；使用手機開啟時，則會自動切換回單欄排版。判斷門檻為螢幕寬度 `600px`。

也可以在網址後面加上 `?view=web`，明確指定使用 Web 寬版：

```text
http://localhost:5173/?view=web
```

GitHub Pages 的 Web 寬版網址為：

```text
https://sunkeeper316.github.io/sunkeeper_studio_website/?view=web
```

Web 寬版會顯示 App 與遊戲的介紹文字。請注意參數是 `?view=web`，不是在網址後面加 `/web`。

若要讓同一個區域網路中的其他裝置連線，可執行：

```bash
npm run dev -- --host
```

## 多語系

網站使用 [vue-i18n](https://vue-i18n.intlify.dev/)，翻譯與語言設定都在 `src/i18n.js`。

### 支援語言

| 語言 | 代碼 | 選單顯示 | 網址 |
| --- | --- | --- | --- |
| 英文（美國） | `en-US` | English | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=en-US> |
| 繁體中文 | `zh-TW` | 繁體中文 | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=zh-TW> |
| 簡體中文 | `zh-CN` | 简体中文 | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=zh-CN> |
| 日文 | `ja-JP` | 日本語 | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=ja-JP> |
| 韓文 | `ko-KR` | 한국어 | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=ko-KR> |
| 德文 | `de-DE` | Deutsch | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=de-DE> |
| 法文 | `fr-FR` | Français | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=fr-FR> |
| 義大利文 | `it-IT` | Italiano | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=it-IT> |
| 印尼文 | `id` | Bahasa Indonesia | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=id> |
| 泰文 | `th` | ไทย | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=th> |
| 越南文 | `vi` | Tiếng Việt | <https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=vi> |

### 多語系網址

在網址加上 `?lang=語言代碼` 即可指定語言，適合分享給特定語系的使用者，或放在各語系的商店頁、社群貼文中。各語言網址見上方表格。

```text
https://sunkeeper316.github.io/sunkeeper_studio_website/?lang=ja-JP
```

- 可以只寫主要語言，例如 `?lang=ja`、`?lang=fr` 也有效；中文的 `?lang=zh-Hant`、`?lang=zh-Hans` 會分別對應繁體、簡體。
- 可以和 Web 寬版參數一起使用，順序不限：

  ```text
  https://sunkeeper316.github.io/sunkeeper_studio_website/?view=web&lang=en-US
  ```

- 不支援的語言代碼會被忽略，改用瀏覽器語言自動選擇。
- 從右上角下拉選單切換語言時，網址的 `lang` 參數會跟著更新（不會重新整理頁面），直接複製網址分享即可。
- 本機開發時同樣適用，例如 `http://localhost:5173/?lang=ko-KR`。

### 自動選擇語言

網址沒有 `?lang=` 參數時，會讀取瀏覽器語言（`navigator.language`）自動選擇語言；手機瀏覽器回報的就是手機的系統語言。

- 依主要語言比對，例如 `ja`、`ja-JP` 都會顯示日文，`fr-CA` 會顯示法文。
- 中文會再分繁簡：`zh-CN`、`zh-Hans`、`zh-SG` 顯示簡體中文，其他中文（如 `zh-TW`、`zh-HK`、`zh-Hant`）顯示繁體中文。
- 不支援的語言，以及缺少的翻譯字串，都會使用英文（`en-US`）。
- 優先順序：網址 `?lang=` 參數 > 瀏覽器語言 > 英文。
- 使用者可從右上角的語言下拉選單手動切換；切換時會同步更新 `<html lang>` 與網址的 `lang` 參數。

### 遊戲／App 名稱規則

- 「超級暗棋」只有繁體、簡體使用中文名稱（超級暗棋／超级暗棋），其他語言一律使用 `SuperBanqi`。
- 「下去吧卡皮巴拉」同樣只有繁體、簡體使用中文名稱，其他語言使用 `Capy Down`。
- PicClip、PicGrids、ThunderForce 在所有語言都使用英文名稱，直接寫在 `src/App.vue`，不經過翻譯。

### 新增或修改文案

1. 在 `src/i18n.js` 的 `messages` 中，**每一種語言**都加上相同的 key，例如：

   ```js
   'en-US': {
     new_app_description: 'A short description of the new app.',
   },
   'zh-TW': {
     new_app_description: '新 App 的簡短介紹。',
   },
   // ...其他語言也要加
   ```

2. 在 `src/App.vue` 用 `$t('key')` 顯示：

   ```vue
   <div class="app-description">{{ $t('new_app_description') }}</div>
   ```

   屬性（如 `alt`、`aria-label`）要用 `:` 綁定，才會跟著語言切換：

   ```vue
   :aria-label="`${$t('super_banqi_name')} on the App Store（在新分頁開啟）`"
   ```

### 新增語言

1. 在 `src/i18n.js` 的 `messages` 加入新語言代碼，並補齊所有 key 的翻譯。
2. 在同一檔案的 `languages` 陣列加入 `{ code: '代碼', label: '該語言的自稱' }`，下拉選單就會出現這個語言，自動選擇語言也會一併生效。

### 測試語系

1. 執行 `npm run dev` 並開啟網站。
2. 從右上角下拉選單逐一切換語言，確認文案正確、長句子沒有跑版。
3. 測試自動選擇語言（Chrome）：開啟開發者工具 → `Cmd+Shift+P`（Windows 為 `Ctrl+Shift+P`）輸入 `sensors` → 在 **Locale** 填入語言代碼（如 `ja-JP`、`th`、`es-ES`）→ 重新整理頁面。
4. 用手機測試時，可執行 `npm run dev -- --host`，再用手機開啟終端機顯示的區網網址，並切換手機系統語言確認。

## 建置與預覽正式版本

```bash
npm run build
npm run preview
```

正式版本會建置在 `dist` 資料夾中。執行預覽指令後，在瀏覽器開啟終端機顯示的網址即可查看。
