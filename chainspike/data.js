// チェーンスパイク（軽アイゼン）のデータ
// ・数字はメーカー・日本の正規代理店の公式ページの値です。出典は src に。確認日は 2026年12月8日（モンベルのみ 2026年12月21日）。
//   公式ページで確認できなかった数字は、山と溪谷オンラインの記事（メーカー公表値をまとめたもの）の値で、src にそう書いています。
// ・weight は「両足（1ペア）」の重さ（g）。サイズは Mサイズ（ないものは注記）。weightNote に注意書き。
// ・spikes は片足の爪の数、spikeLen は爪の長さ（mm）。わからないものは null（表では「未確認」）。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
const CHECKED = "2026年12月8日";

const YAMAKEI = { label: "山と溪谷オンライン「チェーンスパイク10選」", url: "https://www.yamakei-online.com/yama-ya/detail.php?id=3777" };

const SPIKES = [
  {
    id: "evernew-ul-chain-cleat",
    brand: "エバニュー",
    name: "U.L.チェーンクリート EBY036",
    search: "エバニュー U.L.チェーンクリート EBY036",
    use: "街・低山の凍った道",
    spikes: 7,
    spikeLen: 5,
    weight: 72,
    weightNote: "MLサイズ（SMは68g）",
    sizes: "SM（23〜25cm）／ML（25〜28cm）",
    price: 5500,
    priceType: "official",
    priceDate: "2026-12-08",
    priceSrc: "https://outdoor.evernew.co.jp/products/detail/6048",
    point: "両足72gと、10モデルの中でとびぬけて軽く小さい1足。爪は短め（約5mm）なので、凍った登山口や街の雪道の「お守り」向きです。",
    tags: ["最軽量", "安い"],
    pros: ["両足72g（ML）と、とても軽い", "手のひらサイズで、ザックに入れっぱなしにできる", "スニーカーにもつけやすい"],
    cons: ["爪が約5mmと短く、深い雪や長い雪の斜面には向かない", "爪の数も片足7本と少なめ"],
    forWho: "雪が少ない低山や冬の街歩きで、もしものために持っておきたい人。",
    src: [
      { label: "エバニュー公式（製品ページ）", url: "https://outdoor.evernew.co.jp/products/detail/6048" },
      YAMAKEI
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：5,500円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10050306&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fir20251022%2Feby036_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2Feby036%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "evernew-qel-cleat",
    brand: "エバニュー",
    name: "Q.E.L.クリート EBYL202",
    search: "エバニュー Q.E.L. Cleat EBYL202",
    use: "低山ハイク",
    spikes: null,
    spikeLen: 10,
    weight: 240,
    weightNote: "Mサイズ",
    sizes: "S（23〜24.5cm）／M（25〜26.5cm）／L（27〜28.5cm）／XL（29〜30.5cm）",
    price: 8800,
    priceType: "official",
    priceDate: "2026-12-08",
    priceSrc: "https://outdoor.evernew.co.jp/products/detail/6480",
    point: "チェーンの代わりに金属部分の多くをウレタンにした新しい形。チェーンがからまらず、つけやすさを重視したモデルです。",
    tags: ["つけやすい", "新モデル"],
    pros: ["チェーンがないので、からまりにくい", "やわらかい底のスニーカーにも対応（メーカー説明）", "爪は約10mmで、凍った道をしっかりつかむ"],
    cons: ["爪の数は公式ページに記載なし（未確認）", "12月8日時点、公式ストアではSとXLが品切れ"],
    forWho: "チェーン式のからまりや、つけにくさが苦手な人。はじめての1足にも。",
    src: [
      { label: "エバニュー公式（製品ページ）", url: "https://outdoor.evernew.co.jp/products/detail/6480" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：8,800円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af95b.97944b5d.5a1af95c.ad80c596/?me_id=1191679&item_id=10144927&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fsakaiya%2Fcabinet%2F05449151%2Fevernew%2Febyl20201.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af95b.97944b5d.5a1af95c.ad80c596/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsakaiya%2F202601081828%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "montbell-chain-spike",
    brand: "モンベル",
    name: "チェーンスパイク #1129740",
    search: "モンベル チェーンスパイク 1129740",
    use: "低山ハイク",
    spikes: 12,
    spikeLen: null,
    weight: 263,
    weightNote: "Mサイズ",
    sizes: "S（20.5〜23.5cm・242g）／M（23.0〜26.0cm・263g）／L（25.5〜28.5cm・287g）／XL（28.0〜31.0cm・316g）",
    price: 5800,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1129740",
    point: "片足12本爪で、10モデルの中でも手ごろな価格。まず1足ほしい人の定番です。",
    tags: ["定番", "安い"],
    pros: ["12本爪で、価格が手ごろ", "モンベルの店舗が多く、試しやすい・買いやすい"],
    cons: ["爪の長さは未確認（公式ページに記載なし）", "爪の数は公式ページに記載がなく、山と溪谷オンラインの記事の値"],
    forWho: "近くのモンベルの店で実物を見て、手ごろな1足を選びたい人。",
    src: [
      { label: "モンベル公式オンラインストア（#1129740）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1129740" },
      YAMAKEI
    ],
    // 楽天の「商品リンク」から作ったリンクと画像（品番1129740・全サイズ選べる出品）。リンク先ショップの価格：5,918円（税込・送料別）（2026/12/22時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b46bc1d.f330bd1a.5b46bc1e.c372b3ba/?me_id=1281518&item_id=10078186&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fkougushop%2Fcabinet%2F09039747%2Fimgrc0192559422.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b46bc1d.f330bd1a.5b46bc1e.c372b3ba/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkougushop%2Fmontbell-1129740-og%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "kahtoola-microspikes",
    brand: "カトゥーラ（Kahtoola）",
    name: "マイクロスパイク",
    search: "Kahtoola MICROspikes",
    use: "低山ハイク・雪の登山道",
    spikes: 12,
    spikeLen: 9.5,
    weight: 338,
    weightNote: "Mサイズ",
    sizes: "S（23〜26cm）／M（26〜29cm）／L（29cm〜）",
    price: 14300,
    priceType: "official",
    priceDate: "2026-12-08",
    priceSrc: "https://highmount-store.jp/view/item/000000002329",
    point: "チェーンスパイクの元祖ともいえる定番。12本の爪が足の裏全体にあり、凍った雪道でも安定します。",
    tags: ["定番", "しっかり"],
    pros: ["チェーンスパイクの定番で、使っている人が多い", "伸びるバンドで、引っかけるだけでつけられる", "収納ケースつき"],
    cons: ["14,300円と高め", "楽天では海外からの取り寄せが多く、価格が高い（12月8日時点）"],
    forWho: "雪の登山道を毎年歩く人。長く使える定番がほしい人。",
    src: [
      { label: "ハイマウント公式（日本正規代理店・製品ページ）", url: "https://highmount-store.jp/view/item/000000002329" },
      { label: "MONTANE（取扱店）製品ページ：両足の重さ・爪の長さ（3/8インチ）", url: "https://www.montane.co.jp/product-page/kahtoola-マイクロスパイク" }
    ],
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "kahtoola-exospikes",
    brand: "カトゥーラ（Kahtoola）",
    name: "エクソスパイク",
    search: "Kahtoola EXOspikes",
    use: "冬のトレラン・ハイキング",
    spikes: 12,
    spikeLen: null,
    weight: 208,
    weightNote: "Mサイズ・両足か片足かの記載なし",
    sizes: "XS（23〜24.5cm）／S（24.5〜26cm）／M（26〜28cm）／L（28〜30cm）",
    price: 12100,
    priceType: "official",
    priceDate: "2026-12-08",
    priceSrc: "https://highmount-store.jp/view/item/000000002331",
    point: "マイクロスパイクより軽い、冬のトレイルランニング向けモデル。爪は固いタングステンカーバイドです。",
    tags: ["軽い", "トレラン"],
    pros: ["マイクロスパイクより軽い（M：約208g）", "雪・氷・土がまざる冬の低山で使いやすい", "サイズが4つあり、合わせやすい"],
    cons: ["爪の長さは公式ページに記載なし", "本格的な雪の斜面には向かない"],
    forWho: "冬もトレランや速いペースのハイキングをする人。",
    src: [
      { label: "ハイマウント公式（日本正規代理店・製品ページ）", url: "https://highmount-store.jp/view/item/000000002331" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：11,000円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5aa2e0cc.514e23e8.5aa2e0cd.8a0617e3/?me_id=1261721&item_id=10411679&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fsports-bazaar%2Fcabinet%2Fshiratori-193%2Fs-41kaht-68840_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5aa2e0cc.514e23e8.5aa2e0cd.8a0617e3/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsports-bazaar%2Fs-41kaht-68840%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "bd-access-spike",
    brand: "ブラックダイヤモンド",
    name: "アクセススパイク トラクションディバイス",
    search: "ブラックダイヤモンド アクセススパイク",
    use: "低山ハイク・山小屋へのアプローチ",
    spikes: 14,
    spikeLen: 8,
    weight: 250,
    weightNote: "Mサイズ（片足125g×2）",
    sizes: "S／M／L／XL",
    price: 13200,
    priceType: "official",
    priceDate: "2026-12-08",
    priceSrc: "https://www.bluesheep.co.jp/store/g/gBD37030004/",
    point: "片足14本爪で、つま先の真ん中にも1本爪があり、のぼりで足が前に進みやすい形。重さも両足250gと軽めです。",
    tags: ["爪が多い", "軽め"],
    pros: ["14本爪（つま先にも1本）で、のぼりで足が止まりにくい", "両足250g（M）と、爪の数のわりに軽い", "かかとにループがあり、つけ外ししやすい"],
    cons: ["13,200円と高め", "メーカーも、長い雪渓や急な雪・氷の斜面では登山用アイゼンをすすめている"],
    forWho: "冬の低山や、山小屋までの雪道を歩く人。",
    src: [
      { label: "ブルーシープ公式（日本代理店・製品ページ）", url: "https://www.bluesheep.co.jp/store/g/gBD37030004/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：13,200円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10074633&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fatsuma_review%2F13762960%2Fb17370_rv26fw.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fb17370%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "bd-distance-spike",
    brand: "ブラックダイヤモンド",
    name: "ディスタンススパイク トラクションディバイス",
    search: "ブラックダイヤモンド ディスタンススパイク",
    use: "冬のトレラン",
    spikes: 14,
    spikeLen: 8,
    weight: 230,
    weightNote: "Mサイズ（片足115g×2）",
    sizes: "S／M／L／XL",
    price: 16500,
    priceType: "official",
    priceDate: "2026-12-08",
    priceSrc: "https://www.bluesheep.co.jp/store/g/gBD37000004/",
    point: "トレランシューズ用。つま先がソフトシェルのカバーになっていて、雪が入りにくく足先が冷えにくい作りです。",
    tags: ["トレラン", "雪が入りにくい"],
    pros: ["つま先のカバーで、雪の入りこみと足先の冷えを防ぐ", "14本爪で両足230g（M）と軽い"],
    cons: ["16,500円と10モデルの中でいちばん高い", "12月8日時点、代理店の公式ストアでは入荷待ち"],
    forWho: "冬もトレランをする人。",
    src: [
      { label: "ブルーシープ公式（日本代理店・製品ページ）", url: "https://www.bluesheep.co.jp/store/g/gBD37000004/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：16,000円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af88c.a501e30f.5a1af88d.3caec780/?me_id=1235177&item_id=10003879&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Ftrail%2Fcabinet%2F03072257%2Ftrailspike1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af88c.a501e30f.5a1af88d.3caec780/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftrail%2Fdistancespike%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "hillsound-trail-crampon",
    brand: "ヒルサウンド",
    name: "トレイルクランポン",
    search: "ヒルサウンド トレイルクランポン",
    use: "雪の登山道・残雪期",
    spikes: 11,
    spikeLen: 15,
    weight: 462,
    weightNote: "Mサイズ",
    sizes: "XS〜XL（くわしくはメーカーで確認）",
    price: 11000,
    priceType: "media",
    priceDate: "2026-12-08",
    priceSrc: "https://www.yamakei-online.com/yama-ya/detail.php?id=3777",
    point: "爪の長さは約15mmで、長さがわかっている中ではいちばん長いモデル。やわらかい雪でも爪がしっかり刺さります。",
    tags: ["爪が長い", "しっかり"],
    pros: ["爪が約15mmと長く、雪にしっかり刺さる", "足の甲をおおうベルトで、ずれにくい"],
    cons: ["両足462g（M）と、10モデルの中でいちばん重い（重さがわかっている中で）", "価格・重さは記事の値（公式で未確認）"],
    forWho: "雪が多めの登山道や、残雪期の山を歩く人。",
    src: [YAMAKEI],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：8,800円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131135.3a3d3052.5a131136.ad042f49/?me_id=1421497&item_id=10000518&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fbasecamp-saga%2Fcabinet%2Fgoods2402%2Fdir8%2F18002hsd01.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131135.3a3d3052.5a131136.ad042f49/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbasecamp-saga%2F18002hsd01%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "snowline-chainsen-pro",
    brand: "スノーライン",
    name: "チェーンセン プロ",
    search: "スノーライン チェーンセンプロ",
    use: "低山ハイク",
    spikes: 11,
    spikeLen: null,
    weight: 330,
    weightNote: "Mサイズ（Sは爪8本）",
    sizes: "S／M／L／XL（くわしくはメーカーで確認）",
    price: 6930,
    priceType: "media",
    priceDate: "2026-12-08",
    priceSrc: "https://www.yamakei-online.com/yama-ya/detail.php?id=3777",
    point: "韓国のチェーンアイゼンの定番ブランド。11本爪で、7,000円前後の手ごろな価格です。",
    tags: ["安い"],
    pros: ["7,000円前後と手ごろ", "楽天でも取り扱うお店が多い（12月8日時点）"],
    cons: ["Sサイズは爪が8本に減る", "価格・重さは記事の値（公式で未確認）。爪の長さも未確認"],
    forWho: "予算をおさえて、しっかりめの1足がほしい人。",
    src: [YAMAKEI],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：6,534円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10028166&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fsukeneko9%2F10028166_01.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2F10028166%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "nortec-trail-24",
    brand: "ノルテック",
    name: "トレイル 2.4",
    search: "ノルテック トレイル2.4",
    use: "冬のトレラン・ハイキング",
    spikes: 14,
    spikeLen: 8,
    weight: 170,
    weightNote: "Mサイズ",
    sizes: "S／M／L／XL（くわしくはメーカーで確認）",
    price: 12650,
    priceType: "media",
    priceDate: "2026-12-08",
    priceSrc: "https://www.yamakei-online.com/yama-ya/detail.php?id=3777",
    point: "14本爪なのに両足170g（M）と、とても軽いモデル。トレランでも足が重くなりにくいです。",
    tags: ["軽い", "爪が多い"],
    pros: ["14本爪で両足170g（M）", "トレランにも使える軽さ"],
    cons: ["12,650円と高め", "価格・重さは記事の値（公式で未確認）"],
    forWho: "軽さと爪の多さを両方ほしい人。冬のトレランにも。",
    src: [YAMAKEI],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：12,650円（税込）（2026/12/09時点・楽天スーパーSALE期間中）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131b21.36a16804.5a131b22.ec672381/?me_id=1214860&item_id=10039542&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fmoose%2Fcabinet%2Fnortec-trail24_1800x.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131b21.36a16804.5a131b22.ec672381/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmoose%2F202408%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];
