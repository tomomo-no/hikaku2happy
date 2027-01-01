// ネックウォーマー・ニット帽（登山・雪遊び）のデータ
// ・数字はメーカー・日本の公式ストアの値です。出典は src に。確認日は 2026年12月30日。
//   モンベル＝モンベル公式オンラインショップ、ファイントラック＝ファイントラック公式ストア、パタゴニア＝パタゴニア日本公式サイト。
// ・kind：neck＝ネックウォーマー　beanie＝ニット帽（ビーニー）
// ・weight は公式ページに書かれている重さ（g）。モンベルは「平均重量」。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・楽天：12月30日に楽天の検索で、新品の出品があることを確認したものだけ楽天ボタンを出します。
//   見つからなかったものは noRakuten: true にして、公式サイトのボタンを出します。
//   モンベルは楽天に公式の店がなく、楽天の店の価格は公式より高いものが多いです（各商品のメモ）。
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
// ・画像：楽天の「商品リンク」で作った画像とリンクを image・links.rakuten に入れています（2027年1月1日）。モンベルの3商品は楽天の店が公式より高いため、まだ入れていません。
const CHECKED = "2026年12月30日";

const ITEMS = [
  {
    id: "montbell-stretch-climaplus200-neck",
    kind: "neck",
    brand: "モンベル",
    name: "ストレッチクリマプラス200 ネックゲーター #1118155",
    search: "モンベル ストレッチクリマプラス200 ネックゲーター 1118155",
    material: "フリース",
    materialNote: "ポリエステル97%・ポリウレタン3%",
    weight: 38,
    feature: "縦横に伸びるフリース。かぶるだけのシンプルな形",
    sizes: "フリーサイズ（最大周囲59cm）",
    price: 1980,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1118155",
    point: "縦にも横にも伸びるフリース素材のネックウォーマーです。裏が起毛していて空気をたくわえるので、あたたかいとメーカーは説明しています。今回いちばん手ごろな価格です。",
    tags: ["いちばん手ごろ", "フリース"],
    pros: ["公式価格1,980円で、今回の8モデルでいちばん手ごろ", "よく伸びるので、首にほどよくフィットする（メーカーの説明より）", "通気性があり、動いても蒸れにくいとされる"],
    cons: ["楽天の店の価格は公式より高め（12月30日時点、送料こみで約2,900〜5,200円）", "摩擦で毛羽が抜けることがある（メーカーの注意書きより）", "鼻まで上げて止める工夫はない。顔まで守りたいなら、ほかのモデルも検討を"],
    forWho: "雪遊びや冬キャンプ用に、まず1つ手ごろなネックウォーマーがほしい人。家族の分もそろえたい人。",
    src: [
      { label: "モンベル公式（#1118155）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1118155" }
    ],
    // 楽天の店の価格：2,879円＋送料400円（Cotonas）、2,950円（送料無料・もふなみショップ）など（2026/12/30時点）
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "montbell-climaair-neck",
    kind: "neck",
    brand: "モンベル",
    name: "クリマエア ネックゲーター #1118354",
    search: "モンベル クリマエア ネックゲーター 1118354",
    material: "フリース",
    materialNote: "クリマエア（ポリエステル）",
    weight: 41,
    feature: "鼻の所に樹脂の芯。上のコードでしめられる",
    sizes: "フリーサイズ（最大周囲59cm）",
    price: 2750,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1118354",
    point: "上のふちにコードがあり、しめて顔にフィットさせられるネックゲーターです。鼻に当たる所に樹脂の芯が入っていて、鼻まで上げてもずれ落ちにくくしています。",
    tags: ["鼻までおおえる", "フリース"],
    pros: ["鼻の所の芯で、鼻まで上げてもずれにくい（メーカーの説明より）", "上のコードでしめて、すき間風をふせげる", "3千円以下（公式価格2,750円）で、色が4色"],
    cons: ["楽天の店の価格は公式より高め（12月30日時点、送料こみで約3,300〜4,800円）", "ウールではないので、ぬれたときのあたたかさはメーカーの説明にない（未確認）"],
    forWho: "風の強い日の雪山や、スキー場のリフトで、鼻や口まで守りたい人。",
    src: [
      { label: "モンベル公式（#1118354）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1118354" }
    ],
    // 楽天の店の価格：3,279円（送料こみ・Cotonas）、3,420円（送料無料・WILLS）など（2026/12/30時点）
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "montbell-supermerino-exp-neck",
    kind: "neck",
    brand: "モンベル",
    name: "スーパーメリノウール EXP.ネックゲーター #1118405",
    search: "モンベル スーパーメリノウール EXP. ネックゲーター 1118405",
    material: "ウール",
    materialNote: "メリノウール79%・ポリエステル18%・ナイロン2%・ポリウレタン1%",
    weight: 34,
    feature: "厚手のメリノウール。上にゴムが入りずれにくい",
    sizes: "S（上囲44cm）／M（49cm）／L（52cm）",
    price: 3080,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1118405",
    point: "厚手のメリノウール（ちくちくしにくい細い羊毛）を使ったネックゲーターです。メーカーは「保温性と速乾性を両立」と説明しています。上のふちにゴムが入っていて、ずれにくくしています。",
    tags: ["ウール", "3サイズ"],
    pros: ["ウール79%。ウールはぬれてもあたたかさが残りやすく、においも出にくい素材", "S・M・Lの3サイズから首の太さで選べる", "34gと、今回のネックウォーマーでいちばん軽い"],
    cons: ["サイズを選ぶ必要がある。合わないと、ゆるい・きついことも", "ウールは洗濯に気をつかう（洗い方は商品の表示を確認）"],
    forWho: "汗をかく冬の登山で、ぬれても冷えにくいウールを選びたい人。首の太さに合わせてサイズを選びたい人。",
    noRakuten: true,
    official: "https://webshop.montbell.jp/goods/disp.php?product_id=1118405",
    src: [
      { label: "モンベル公式（#1118405）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1118405" }
    ],
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "patagonia-r1-daily-neck-gaiter",
    kind: "neck",
    brand: "パタゴニア",
    name: "R1 デイリー・ネック・ゲイター 22385",
    search: "パタゴニア R1 デイリー ネックゲイター 22385",
    material: "フリース",
    materialNote: "リサイクル・ポリエステル94%・ポリウレタン6%",
    weight: 43,
    feature: "ネック・顔おおい・帽子の3通りに使える。外側は水をはじく",
    sizes: "サイズの数字は公式ページに記載なし（未確認）",
    price: 5940,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://www.patagonia.jp/product/r1-daily-neck-gaiter/22385.html",
    point: "パタゴニアの定番フリース「R1」シリーズのネックゲイターです。首に巻くだけでなく、顔をおおうマスクや帽子としても使えるとメーカーは説明しています。外側は水をはじき、内側はやわらかい生地です。",
    tags: ["3通りに使える", "フリース"],
    pros: ["ネック・フェイスマスク・帽子の3通りに使える（メーカーの説明より）", "外側が水をはじくので、雪がついても使いやすい", "伸縮するコードでフィットを調節できる"],
    cons: ["5,940円と、ネックウォーマーの中ではいちばん高い", "楽天の店の価格は公式より高め（12月30日時点、約7,390円）"],
    forWho: "1つで首・顔・頭をまかなって、荷物を少なくしたい人。雪や風の中を長く歩く人。",
    src: [
      { label: "パタゴニア日本公式（22385）", url: "https://www.patagonia.jp/product/r1-daily-neck-gaiter/22385.html" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：7,390円（税込、送料無料）・ACTIVE BOARD SELECT（2027/1/1時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5bca6175.7411fd4c.5bca6176.c8b3dd3a/?me_id=1398221&item_id=10005239&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Factiveboardselect%2Fcabinet%2F08259549%2F12998987%2Fimgrc0206680750.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5bca6175.7411fd4c.5bca6176.c8b3dd3a/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Factiveboardselect%2Fbfp22385mygr%2F%3FvariantId%3Dbfp22385mygr&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "montbell-climaair-earwarmer-cap",
    kind: "beanie",
    brand: "モンベル",
    name: "クリマエアイヤーウォーマーキャップ #1118641",
    search: "モンベル クリマエアイヤーウォーマーキャップ 1118641",
    material: "フリース",
    materialNote: "クリマエア（ポリエステル）、内側のバンドはシャミース（ポリエステル）",
    weight: 38,
    feature: "耳あてつき。毛足の長いフリースで軽い",
    sizes: "S/M／M/L（頭囲の数字は公式ページに記載なし。サイズ表は公式で確認を）",
    price: 2860,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1118641",
    point: "耳あてがついたフリースの帽子です。毛足の長いフリースを粗めに編んでいて、軽くてかさばらないとメーカーは説明しています。通気性もあり、蒸れにくい素材です。",
    tags: ["耳あてつき", "手ごろ"],
    pros: ["耳あてつきで、耳までしっかりあたたかい", "公式価格2,860円と、ニット帽の中でいちばん手ごろ", "通気性があり、動いても蒸れにくい（メーカーの説明より）"],
    cons: ["楽天の店の価格は公式より高め（12月30日時点、送料こみで約4,280円）", "通気性があるぶん、風は通りやすい。風の強い山ではフードと組み合わせて", "頭囲の数字は公式ページに書かれていない（未確認）"],
    forWho: "雪遊びや冬キャンプで、耳まで手軽にあたたかくしたい人。",
    src: [
      { label: "モンベル公式（#1118641）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1118641" }
    ],
    // 楽天の店の価格：3,950円＋送料330円（OneOne-O）（2026/12/30時点）
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "finetrack-drautclaw-beanie",
    kind: "beanie",
    brand: "ファイントラック",
    name: "ドラウトクロービーニー FHU0227",
    search: "ファイントラック ドラウトクロービーニー FHU0227",
    material: "化繊（うす手）",
    materialNote: "ポリエステル100%（日本製）",
    weight: 22,
    feature: "うす手の1枚生地。ヘルメットの下にもかぶれる",
    sizes: "S/M（頭囲53〜58cm）／L/XL（57〜62cm）",
    price: 3520,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://www.finetrack.com/c/accessory/acce-head/acce-head-beanie/FHU0227",
    point: "汗をすばやく広げて乾かす生地を使った、うす手のビーニーです。メーカーは「高い保温性を必要としない秋山などの活動に向く」としています。冬は、歩いて汗をかく時間や、ヘルメットの下に使う1枚と考えるとよいです。",
    tags: ["いちばん軽い", "ヘルメット下にも"],
    pros: ["22gと、今回の8モデルでいちばん軽い", "汗を広げて乾かす生地で、歩いても蒸れにくい（メーカーの説明より）", "ヘルメットの下にもかぶれる。日本製"],
    cons: ["うす手なので、休けい中や雪遊びで立ち止まる時間には寒いことも（メーカーも高い保温性が要らない場面向けとしている）", "耳まで深くおおうかどうかは公式ページに書かれていない（未確認）", "楽天では送料がかかる店が多い（12月30日時点、送料こみで約3,500〜3,870円）"],
    forWho: "冬の低山を歩くときの汗冷え対策に、うすくて軽い帽子がほしい人。ヘルメットの下にかぶる帽子をさがしている人。",
    src: [
      { label: "ファイントラック公式ストア（FHU0227）", url: "https://www.finetrack.com/c/accessory/acce-head/acce-head-beanie/FHU0227" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：3,500円（税込、送料無料）・信州トレイルマウンテン（2027/1/1時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af88c.a501e30f.5a1af88d.3caec780/?me_id=1235177&item_id=10004319&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Ftrail%2Fcabinet%2Ffinetrack%2Fdroutclobene221.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af88c.a501e30f.5a1af88d.3caec780/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftrail%2Fdrotclobeanie22%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "finetrack-snow-beanie",
    kind: "beanie",
    brand: "ファイントラック",
    name: "スノービーニー FHU0222",
    search: "ファイントラック スノービーニー FHU0222",
    material: "化繊（撥水＋保温）",
    materialNote: "表：ナイロン100%（撥水）／裏：ポリエステル100%（日本製）",
    weight: 34,
    feature: "耳まで深くおおう。表は雪がつきにくい撥水生地",
    sizes: "S（頭囲54〜56cm）／M（56〜58cm）／L（58〜60cm）",
    price: 6600,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://www.finetrack.com/c/accessory/acce-head/acce-head-beanie/FHU0222",
    point: "冬山での活動全般を考えて作られた、耳までしっかりおおうビーニーです。表は撥水（水をはじく）生地で雪がつきにくく、肌側は汗でぬれても冷たくなりにくい生地です（メーカーの説明より）。",
    tags: ["冬山向け", "撥水"],
    pros: ["耳までおおう長さで、冬山での活動全般に向くとメーカーが説明", "表が撥水生地なので、雪や雨でもぬれにくい", "34gと軽く、ヘルメットの下にもかぶれる。日本製", "S・M・Lの3サイズで頭囲に合わせて選べる"],
    cons: ["6,600円と高め", "細かいニット生地なので、枝やマジックテープにひっかけると傷むことがある（メーカーの注意書きより）", "サイズを選ぶ必要がある"],
    forWho: "雪の山を歩く人、冬山を始めたい人。雪がつきにくい帽子がほしい人。",
    src: [
      { label: "ファイントラック公式ストア（FHU0222）", url: "https://www.finetrack.com/c/accessory/acce-head/acce-head-beanie/FHU0222" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：6,600円（税込、送料無料）・P2 Chiba Peak Pulse（2027/1/1時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a133c5b.377caaf9.5a133c5c.fb02a978/?me_id=1439125&item_id=10005571&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fp2chiba%2Fcabinet%2Fir20240710%2Ffhu0222_24fw_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a133c5b.377caaf9.5a133c5c.fb02a978/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fp2chiba%2Ffhu0222%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "patagonia-brodeo-beanie",
    kind: "beanie",
    brand: "パタゴニア",
    name: "ブロデオ・ビーニー 29206",
    search: "パタゴニア ブロデオ ビーニー 29206",
    material: "ウール",
    materialNote: "リサイクル・ウール65%・リサイクル・ナイロン31%・その他の繊維4%",
    weight: 82,
    feature: "ウールのリブ編み。6cm幅の折り返し",
    sizes: "ワンサイズ（頭囲約58cm）",
    price: 8250,
    priceType: "official",
    priceDate: "2026-12-30",
    priceSrc: "https://www.patagonia.jp/product/brodeo-beanie/29206.html",
    point: "リサイクル・ウールを65%使った、折り返しのあるリブ編みのビーニーです。使ううちに伸びてなじむ作りだとメーカーは説明しています。ふだん使いにもしやすい形です。",
    tags: ["ウール", "街でも使える"],
    pros: ["ウール65%で、あたたかい", "折り返しの幅（6cm）で、かぶる深さを調節しやすい", "ふだん使いにもなじむ見た目"],
    cons: ["8,250円と、今回の8モデルでいちばん高い", "82gと、ほかのニット帽より重い", "ワンサイズのみ。頭囲が58cmから大きく外れる人は合わないことも"],
    forWho: "冬キャンプや雪遊び、街でも同じ帽子を使いたい人。ウールのあたたかさを選びたい人。",
    src: [
      { label: "パタゴニア日本公式（29206）", url: "https://www.patagonia.jp/product/brodeo-beanie/29206.html" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：7,680円（税込、送料無料）・雑貨倉庫TOKIA（2027/1/1時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5bca604e.f0b4135a.5bca604f.61a7eb8e/?me_id=1282826&item_id=10013680&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fhypermarket%2Fcabinet%2Fwear%2Fpatagonia%2F29206-bk--01.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5bca604e.f0b4135a.5bca604f.61a7eb8e/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhypermarket%2F29206%2F%3FvariantId%3D29206&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];
