import { createI18n } from 'vue-i18n';

const messages = {
  'en-US': {
    brand_tagline: 'Independent app studio creating simple, useful, and creative mobile apps.',
    description: 'Here are some friendly tools and little games. We hope you enjoy them. Get in touch with us for any project inquiries or technical support.',
    tools_title: 'Tools',
    download_app: 'Download the app',
    picclip_description: 'Crop and export photos quickly with a clean, intuitive workflow. Your photos are processed locally on your device and never uploaded to the cloud.',
    picgrids_description: 'Combine 2–12 photos in flexible grid layouts, then drag dividers to fine-tune every frame. Works offline and processes photos entirely on your device.',
    games_title: 'Games',
    contact_title: 'Contact & Support',
    capy_down_name: 'Capy Down',
    capy_down_description: 'Guide a cute capybara downward through endless platforms, dodge obstacles, collect fruit, and see how far you can go!',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: 'Classic Taiwanese dark chess with a Super Piece mode that gives each piece unique abilities. Challenge the AI, play together on one device, or connect over the same Wi-Fi.',
    thunderforce_description: 'A fast-paced robot action shooter featuring multiple robots, primary and special weapons, lightning skills, upgrades, varied stages, and powerful boss battles.',
    download_game: 'Download the game',
    more_coming: 'More links coming soon...'
  },
  'zh-TW': {
    brand_tagline: '獨立應用程式工作室，打造簡單、實用且富有創意的行動 App。',
    description: '這裡有一些友善的小工具和小遊戲，希望你會喜歡。如有任何專案需求或技術支援，歡迎與我們聯繫。',
    tools_title: '小工具',
    download_app: '立即下載',
    picclip_description: '用乾淨直覺的操作快速裁切與匯出照片。所有相片都只在裝置本機處理，不會上傳到雲端。',
    picgrids_description: '支援 2～12 張照片快速拼貼，拖曳分隔線即可自由調整每個區塊；全程離線運作，照片只在裝置本機處理。',
    games_title: '小遊戲',
    contact_title: '聯絡與支援',
    capy_down_name: '下去吧卡皮巴拉',
    capy_down_description: '帶著可愛的卡皮巴拉一路向下，閃避障礙、收集水果，挑戰你能走多遠！',
    super_banqi_name: '超級暗棋',
    super_banqi_description: '保留台灣經典暗棋玩法，並加入棋種特殊能力的超級兵模式。支援電腦 AI、同機雙人與相同 Wi-Fi 連線對戰。',
    thunderforce_description: '節奏明快的機器人動作射擊遊戲。搭配主武器、特殊武器與雷電技能，收集裝備、強化能力並挑戰多元關卡與強大頭目。',
    download_game: '立即下載',
    more_coming: '更多連結即將推出...'
  },
  'zh-CN': {
    brand_tagline: '独立应用程序工作室，打造简单、实用且富有创意的移动 App。',
    description: '这里有一些友善的小工具和小游戏，希望你会喜欢。如有任何项目需求或技术支持，欢迎与我们联系。',
    tools_title: '小工具',
    download_app: '立即下载',
    picclip_description: '通过干净直观的操作快速裁剪与导出照片。所有照片仅在设备本地处理，不会上传到云端。',
    picgrids_description: '支持 2～12 张照片快速拼贴，拖动分隔线即可自由调整每个区域；全程离线运行，照片仅在设备本地处理。',
    games_title: '小游戏',
    contact_title: '联系与支持',
    capy_down_name: '下去吧卡皮巴拉',
    capy_down_description: '带着可爱的卡皮巴拉一路向下，躲避障碍、收集水果，挑战你能走多远！',
    super_banqi_name: '超级暗棋',
    super_banqi_description: '保留台湾经典暗棋玩法，并加入棋种特殊能力的超级兵模式。支持电脑 AI、同机双人与相同 Wi-Fi 联机对战。',
    thunderforce_description: '节奏明快的机器人动作射击游戏。搭配主武器、特殊武器与雷电技能，收集装备、强化能力并挑战多样关卡与强大首领。',
    download_game: '立即下载',
    more_coming: '更多链接即将推出...'
  },
  'ja-JP': {
    brand_tagline: 'シンプルで便利、そして創造的なモバイルアプリを作る独立系アプリスタジオです。',
    description: '使いやすいツールや小さなゲームをご用意しました。楽しんでいただけたら嬉しいです。プロジェクトのご相談や技術サポートは、お気軽にお問い合わせください。',
    tools_title: 'ツール',
    download_app: 'アプリをダウンロード',
    picclip_description: 'シンプルで直感的な操作で、写真をすばやくトリミング＆書き出し。写真はすべて端末内で処理され、クラウドにアップロードされることはありません。',
    picgrids_description: '2〜12枚の写真を自由なグリッドレイアウトで組み合わせ、仕切り線をドラッグして各フレームを細かく調整。オフラインで動作し、写真はすべて端末内で処理されます。',
    games_title: 'ゲーム',
    contact_title: 'お問い合わせ・サポート',
    capy_down_name: 'Capy Down',
    capy_down_description: 'かわいいカピバラを導いて、果てしなく続く足場を下へ下へ！障害物をよけてフルーツを集め、どこまで行けるか挑戦しよう！',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: '台湾の伝統的な「暗棋」に、駒ごとに特殊能力を持つスーパー駒モードを追加。AI対戦、1台で2人対戦、同じWi-Fiでのオンライン対戦に対応。',
    thunderforce_description: 'スピード感あふれるロボットアクションシューティング。多彩なロボット、メイン武器と特殊武器、雷スキル、強化要素、さまざまなステージ、強力なボスバトルを楽しめます。',
    download_game: 'ゲームをダウンロード',
    more_coming: 'その他のリンクも近日公開予定...'
  },
  'ko-KR': {
    brand_tagline: '간단하고 유용하며 창의적인 모바일 앱을 만드는 독립 앱 스튜디오입니다.',
    description: '친근한 도구와 작은 게임들을 소개합니다. 즐겁게 사용해 주세요. 프로젝트 문의나 기술 지원이 필요하시면 언제든지 연락해 주세요.',
    tools_title: '도구',
    download_app: '앱 다운로드',
    picclip_description: '깔끔하고 직관적인 방식으로 사진을 빠르게 자르고 내보내세요. 모든 사진은 기기에서만 처리되며 클라우드에 업로드되지 않습니다.',
    picgrids_description: '2~12장의 사진을 다양한 그리드 레이아웃으로 조합하고, 구분선을 드래그해 각 칸을 세밀하게 조정하세요. 오프라인으로 작동하며 사진은 모두 기기에서 처리됩니다.',
    games_title: '게임',
    contact_title: '문의 및 지원',
    capy_down_name: 'Capy Down',
    capy_down_description: '귀여운 카피바라와 함께 끝없는 발판을 따라 아래로! 장애물을 피하고 과일을 모으며 얼마나 멀리 갈 수 있는지 도전해 보세요!',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: '대만의 전통 암기(반치)에 기물마다 고유 능력을 부여하는 슈퍼 기물 모드를 더했습니다. AI 대전, 한 기기로 2인 플레이, 같은 Wi-Fi 연결 대전을 지원합니다.',
    thunderforce_description: '빠른 템포의 로봇 액션 슈팅 게임. 다양한 로봇, 주무기와 특수 무기, 번개 스킬, 업그레이드, 다채로운 스테이지와 강력한 보스전을 즐겨 보세요.',
    download_game: '게임 다운로드',
    more_coming: '더 많은 링크가 곧 추가됩니다...'
  },
  'de-DE': {
    brand_tagline: 'Unabhängiges App-Studio für einfache, nützliche und kreative mobile Apps.',
    description: 'Hier findest du praktische Tools und kleine Spiele. Wir hoffen, sie gefallen dir. Kontaktiere uns gerne bei Projektanfragen oder für technischen Support.',
    tools_title: 'Tools',
    download_app: 'App herunterladen',
    picclip_description: 'Fotos schnell zuschneiden und exportieren – mit einem klaren, intuitiven Ablauf. Deine Fotos werden lokal auf deinem Gerät verarbeitet und nie in die Cloud hochgeladen.',
    picgrids_description: 'Kombiniere 2–12 Fotos in flexiblen Rasterlayouts und ziehe die Trennlinien, um jeden Rahmen anzupassen. Funktioniert offline und verarbeitet Fotos vollständig auf deinem Gerät.',
    games_title: 'Spiele',
    contact_title: 'Kontakt & Support',
    capy_down_name: 'Capy Down',
    capy_down_description: 'Führe ein süßes Capybara über endlose Plattformen nach unten, weiche Hindernissen aus, sammle Früchte und finde heraus, wie weit du kommst!',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: 'Klassisches taiwanisches „Dunkelschach“ mit einem Super-Figuren-Modus, der jeder Figur besondere Fähigkeiten verleiht. Spiele gegen die KI, zu zweit auf einem Gerät oder im selben WLAN.',
    thunderforce_description: 'Ein rasanter Roboter-Action-Shooter mit mehreren Robotern, Haupt- und Spezialwaffen, Blitzfähigkeiten, Upgrades, abwechslungsreichen Levels und starken Bosskämpfen.',
    download_game: 'Spiel herunterladen',
    more_coming: 'Weitere Links folgen in Kürze...'
  },
  'fr-FR': {
    brand_tagline: 'Studio indépendant qui crée des applications mobiles simples, utiles et créatives.',
    description: 'Découvrez nos outils pratiques et nos petits jeux. Nous espérons qu’ils vous plairont. Contactez-nous pour toute demande de projet ou d’assistance technique.',
    tools_title: 'Outils',
    download_app: 'Télécharger l’app',
    picclip_description: 'Recadrez et exportez vos photos rapidement grâce à une interface claire et intuitive. Vos photos sont traitées localement sur votre appareil et ne sont jamais envoyées dans le cloud.',
    picgrids_description: 'Assemblez 2 à 12 photos dans des grilles flexibles, puis faites glisser les séparateurs pour ajuster chaque cadre. Fonctionne hors ligne et traite les photos entièrement sur votre appareil.',
    games_title: 'Jeux',
    contact_title: 'Contact et assistance',
    capy_down_name: 'Capy Down',
    capy_down_description: 'Guidez un adorable capybara vers le bas à travers des plateformes sans fin, évitez les obstacles, ramassez des fruits et voyez jusqu’où vous pouvez aller !',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: 'Les échecs cachés taïwanais classiques, avec un mode Super Pièces qui donne à chaque pièce des capacités uniques. Affrontez l’IA, jouez à deux sur un même appareil ou en Wi-Fi local.',
    thunderforce_description: 'Un jeu de tir d’action robotique au rythme effréné : plusieurs robots, armes principales et spéciales, pouvoirs de foudre, améliorations, niveaux variés et combats de boss redoutables.',
    download_game: 'Télécharger le jeu',
    more_coming: 'D’autres liens arrivent bientôt...'
  },
  'it-IT': {
    brand_tagline: 'Studio indipendente che crea app mobili semplici, utili e creative.',
    description: 'Ecco alcuni strumenti pratici e piccoli giochi. Speriamo che ti piacciano. Contattaci per richieste di progetti o supporto tecnico.',
    tools_title: 'Strumenti',
    download_app: 'Scarica l’app',
    picclip_description: 'Ritaglia ed esporta foto rapidamente con un flusso semplice e intuitivo. Le foto vengono elaborate localmente sul dispositivo e non vengono mai caricate nel cloud.',
    picgrids_description: 'Combina da 2 a 12 foto in griglie flessibili, poi trascina i divisori per regolare ogni riquadro. Funziona offline ed elabora le foto interamente sul dispositivo.',
    games_title: 'Giochi',
    contact_title: 'Contatti e supporto',
    capy_down_name: 'Capy Down',
    capy_down_description: 'Guida un adorabile capibara verso il basso tra piattaforme infinite, evita gli ostacoli, raccogli la frutta e scopri fin dove riesci ad arrivare!',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: 'Il classico gioco taiwanese degli scacchi nascosti con la modalità Super Pezzi, che dà a ogni pezzo abilità uniche. Sfida l’IA, gioca in due sullo stesso dispositivo o tramite la stessa rete Wi-Fi.',
    thunderforce_description: 'Uno sparatutto d’azione robotico dal ritmo serrato con più robot, armi principali e speciali, abilità fulminanti, potenziamenti, livelli vari e potenti battaglie contro i boss.',
    download_game: 'Scarica il gioco',
    more_coming: 'Altri link in arrivo...'
  },
  id: {
    brand_tagline: 'Studio aplikasi independen yang membuat aplikasi seluler yang sederhana, bermanfaat, dan kreatif.',
    description: 'Berikut beberapa alat praktis dan game kecil. Semoga kamu menyukainya. Hubungi kami untuk pertanyaan proyek atau dukungan teknis.',
    tools_title: 'Alat',
    download_app: 'Unduh aplikasi',
    picclip_description: 'Pangkas dan ekspor foto dengan cepat melalui alur kerja yang rapi dan intuitif. Foto diproses secara lokal di perangkatmu dan tidak pernah diunggah ke cloud.',
    picgrids_description: 'Gabungkan 2–12 foto dalam tata letak kisi yang fleksibel, lalu seret garis pembatas untuk menyesuaikan setiap bingkai. Berfungsi offline dan memproses foto sepenuhnya di perangkatmu.',
    games_title: 'Game',
    contact_title: 'Kontak & Dukungan',
    capy_down_name: 'Capy Down',
    capy_down_description: 'Bawa kapibara lucu turun melewati platform tanpa akhir, hindari rintangan, kumpulkan buah, dan lihat seberapa jauh kamu bisa pergi!',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: 'Catur gelap klasik Taiwan dengan mode Bidak Super yang memberi setiap bidak kemampuan unik. Lawan AI, main berdua di satu perangkat, atau terhubung lewat Wi-Fi yang sama.',
    thunderforce_description: 'Game tembak-tembakan aksi robot yang serba cepat dengan banyak robot, senjata utama dan khusus, skill petir, peningkatan, beragam tahap, dan pertarungan bos yang dahsyat.',
    download_game: 'Unduh game',
    more_coming: 'Tautan lainnya segera hadir...'
  },
  th: {
    brand_tagline: 'สตูดิโอแอปอิสระที่สร้างสรรค์แอปมือถือที่เรียบง่าย มีประโยชน์ และสร้างสรรค์',
    description: 'ที่นี่มีเครื่องมือใช้งานง่ายและเกมเล็ก ๆ หวังว่าคุณจะชอบ หากมีข้อสอบถามเกี่ยวกับโปรเจกต์หรือต้องการความช่วยเหลือด้านเทคนิค ติดต่อเราได้เลย',
    tools_title: 'เครื่องมือ',
    download_app: 'ดาวน์โหลดแอป',
    picclip_description: 'ครอปและส่งออกรูปภาพได้อย่างรวดเร็วด้วยขั้นตอนที่เรียบง่ายและใช้งานง่าย รูปภาพทั้งหมดประมวลผลบนอุปกรณ์ของคุณและไม่ถูกอัปโหลดขึ้นคลาวด์',
    picgrids_description: 'รวมรูป 2–12 รูปในเลย์เอาต์ตารางที่ยืดหยุ่น แล้วลากเส้นแบ่งเพื่อปรับแต่ละช่องได้ตามต้องการ ใช้งานแบบออฟไลน์และประมวลผลรูปภาพบนอุปกรณ์ทั้งหมด',
    games_title: 'เกม',
    contact_title: 'ติดต่อและสนับสนุน',
    capy_down_name: 'Capy Down',
    capy_down_description: 'พาคาปิบาราน่ารักลงไปตามแพลตฟอร์มไม่รู้จบ หลบสิ่งกีดขวาง เก็บผลไม้ แล้วดูว่าคุณจะไปได้ไกลแค่ไหน!',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: 'หมากกระดานแบบคว่ำหน้าคลาสสิกของไต้หวัน พร้อมโหมดซูเปอร์ที่ให้หมากแต่ละตัวมีความสามารถพิเศษ เล่นกับ AI เล่นสองคนในเครื่องเดียว หรือเชื่อมต่อผ่าน Wi-Fi เดียวกัน',
    thunderforce_description: 'เกมยิงแอ็กชันหุ่นยนต์จังหวะเร็ว มีหุ่นยนต์หลายแบบ อาวุธหลักและอาวุธพิเศษ สกิลสายฟ้า การอัปเกรด ด่านที่หลากหลาย และการต่อสู้กับบอสสุดโหด',
    download_game: 'ดาวน์โหลดเกม',
    more_coming: 'ลิงก์เพิ่มเติมเร็ว ๆ นี้...'
  },
  vi: {
    brand_tagline: 'Studio ứng dụng độc lập, tạo ra những ứng dụng di động đơn giản, hữu ích và sáng tạo.',
    description: 'Đây là một số công cụ tiện lợi và trò chơi nhỏ. Hy vọng bạn sẽ thích. Hãy liên hệ với chúng tôi nếu có yêu cầu dự án hoặc cần hỗ trợ kỹ thuật.',
    tools_title: 'Công cụ',
    download_app: 'Tải ứng dụng',
    picclip_description: 'Cắt và xuất ảnh nhanh chóng với thao tác gọn gàng, trực quan. Ảnh được xử lý ngay trên thiết bị của bạn và không bao giờ được tải lên đám mây.',
    picgrids_description: 'Ghép 2–12 ảnh với bố cục lưới linh hoạt, kéo đường chia để tinh chỉnh từng khung. Hoạt động ngoại tuyến và xử lý ảnh hoàn toàn trên thiết bị của bạn.',
    games_title: 'Trò chơi',
    contact_title: 'Liên hệ & Hỗ trợ',
    capy_down_name: 'Capy Down',
    capy_down_description: 'Dẫn chú chuột lang nước đáng yêu đi xuống qua những nền tảng vô tận, né chướng ngại vật, thu thập trái cây và xem bạn có thể đi xa đến đâu!',
    super_banqi_name: 'SuperBanqi',
    super_banqi_description: 'Cờ úp cổ điển của Đài Loan với chế độ Quân Siêu Cấp, mang đến cho mỗi quân cờ khả năng độc đáo. Đấu với AI, chơi hai người trên cùng thiết bị hoặc kết nối qua cùng mạng Wi-Fi.',
    thunderforce_description: 'Game bắn súng hành động robot nhịp độ nhanh với nhiều robot, vũ khí chính và vũ khí đặc biệt, kỹ năng sấm sét, nâng cấp, màn chơi đa dạng và những trận đánh trùm mãn nhãn.',
    download_game: 'Tải trò chơi',
    more_coming: 'Sẽ có thêm liên kết sớm...'
  }
};

export const languages = [
  { code: 'en-US', label: 'English' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'zh-CN', label: '简体中文' },
  { code: 'ja-JP', label: '日本語' },
  { code: 'ko-KR', label: '한국어' },
  { code: 'de-DE', label: 'Deutsch' },
  { code: 'fr-FR', label: 'Français' },
  { code: 'it-IT', label: 'Italiano' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'th', label: 'ไทย' },
  { code: 'vi', label: 'Tiếng Việt' }
];

// Map any language tag (e.g. 'ja', 'fr-CA', 'zh-Hant') to a supported locale code, or null.
const resolveLanguage = (lang) => {
  if (!lang) return null;

  const lowerLang = lang.toLowerCase().replace('_', '-');
  if (lowerLang.startsWith('zh')) {
    if (lowerLang.includes('cn') || lowerLang.includes('hans') || lowerLang.includes('sg')) {
      return 'zh-CN';
    }
    return 'zh-TW';
  }

  const primary = lowerLang.split('-')[0];
  if (primary === 'in') return 'id'; // legacy Indonesian code
  const match = languages.find(({ code }) => code.toLowerCase().split('-')[0] === primary);
  return match ? match.code : null;
};

// Priority: ?lang= URL parameter > browser language > English.
const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    const fromUrl = resolveLanguage(new URLSearchParams(window.location.search).get('lang'));
    if (fromUrl) return fromUrl;
  }
  const browserLang = typeof navigator !== 'undefined' ? navigator.language || navigator.userLanguage : null;
  if (!browserLang) return 'zh-TW';
  return resolveLanguage(browserLang) || 'en-US';
};

const initialLocale = getInitialLanguage();
if (typeof document !== 'undefined') document.documentElement.lang = initialLocale;

const i18n = createI18n({
  legacy: false, // use Composition API
  locale: initialLocale, // auto detect locale
  fallbackLocale: 'en-US',
  messages
});

export default i18n;
