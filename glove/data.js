// 冬山・雪遊び用グローブのデータ
// ・数字はメーカー・日本の正規代理店の公式ページ（公式オンラインストア）の値です。出典は src に。確認日は 2026年12月17日。
// ・weight は公式ページに書かれている重さ（g）。片手か両手かが書かれていないものは weightNote にそう書いています。
//   公式ページに重さがないものは null（表では「未確認」）。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・level は当サイトでまとめた目安：snow＝雪遊び・雪かき・低山　day＝雪山の日帰り・スキー　deep＝厳冬期の雪山
// ・モンベルは公式サイトが不正アクセスの件で12月8日から使えず、数字を確認できないため、今回は入れていません。
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
//   12月17日時点、7モデルとも楽天の「商品リンク」で作ったリンクと画像を入れています（ショップ価格はコメント。price はショップ価格で上書きしない）。
const CHECKED = "2026年12月17日";

const GLOVES = [
  {
    id: "showa-temres-282",
    brand: "ショーワグローブ",
    name: "防寒テムレス No.282",
    search: "ショーワグローブ 防寒テムレス 282",
    level: "snow",
    use: "雪遊び・雪かき・低山",
    shape: "5本指（一体型）",
    waterproof: "防水ウレタンコーティング",
    insulation: "内側はボアの起毛素材",
    weight: null,
    weightNote: "",
    sizes: "M／L／LL／3L（全長27.0〜30.0cm）",
    price: 2420,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://onlineshop.showaglove.co.jp/items/58095026",
    point: "もとは農業・漁業・物流などの作業用の防寒手袋です。外側がウレタンのコーティングで、雪で手がぬれにくいのが特長。2,000円台と、7モデルの中でとびぬけて手ごろです。",
    tags: ["安い", "雪遊び"],
    pros: ["2,420円と、とても手ごろ", "表面が防水ウレタンコーティングで、雪がしみこみにくい", "手のひらに滑り止めの加工がある"],
    cons: ["作業用の手袋で、登山用ではない。メーカーも「冷気を完全に遮断するものではない」としている", "表面のコーティングが傷ついたりすり減ったりすると、水がしみこむ原因になる（メーカーの注意書き）", "重さは公式ページに記載なし（未確認）"],
    forWho: "子どもとの雪遊び、雪かき、雪の少ない低山歩きで、気がねなく使える手袋がほしい人。",
    src: [
      { label: "ショーワグローブ公式オンラインショップ（ブルー）", url: "https://onlineshop.showaglove.co.jp/items/58095026" },
      { label: "同（オリーブグリーン）", url: "https://onlineshop.showaglove.co.jp/items/58095191" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：1,807円〜（税込、送料無料）（2026/12/17時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b09c95c.d3833edb.5b09c95d.dbea15b9/?me_id=1345278&item_id=10000606&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyamashita-yamasen%2Fcabinet%2Fbiiino%2Fitem%2Fmain-image%2F20220216184931_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b09c95c.d3833edb.5b09c95d.dbea15b9/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamashita-yamasen%2F282-2%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "bd-glissade",
    brand: "ブラックダイヤモンド",
    name: "グリセードグローブ BD73082",
    search: "ブラックダイヤモンド グリセードグローブ BD73082",
    level: "day",
    use: "雪山の日帰り・バックカントリー",
    shape: "5本指（一体型）",
    waterproof: "防水透湿インサート（BD.Dry）",
    insulation: "シンサレート 100g/m²＋フリース裏地",
    weight: 162,
    weightNote: "Mサイズ（片手か両手かの記載なし）",
    sizes: "XS／S／M／L／XL",
    price: 13200,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.bluesheep.co.jp/store/g/gBD73082001003/",
    point: "代理店が「登山からバックカントリースキーまで幅広く使えるオールラウンドグローブ」とするモデル。雪山の日帰りの1双めに選びやすい、中くらいの暖かさです。",
    tags: ["軽い", "日帰り向き"],
    pros: ["162g（M）と、重さがわかっている中でいちばん軽い", "防水透湿インサートで、雪や汗のムレに強い", "手のひらはヤギ革で補強されている"],
    cons: ["インナーは取り外せない一体型。中がぬれると乾かしにくい", "厳冬期の高い山には、もっと暖かいモデルのほうが安心"],
    forWho: "雪山の日帰りハイクや、春先の雪山を歩く人。はじめての雪山グローブにも。",
    src: [
      { label: "ブルーシープ公式ストア（製品ページ）", url: "https://www.bluesheep.co.jp/store/g/gBD73082001003/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：13,200円（税込、送料無料）（2026/12/17時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131135.3a3d3052.5a131136.ad042f49/?me_id=1421497&item_id=10005690&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fbasecamp-saga%2Fcabinet%2Fgoods24%2Fdir5%2F14012bkd2403.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131135.3a3d3052.5a131136.ad042f49/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbasecamp-saga%2F14012bkd2403%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "mammut-stoney",
    brand: "マムート",
    name: "ストーニー ハードシェル サーモ グローブ",
    search: "マムート ストーニー ハードシェル サーモ グローブ 1190-00511",
    level: "day",
    use: "スキー・スノーシュー・雪遊び",
    shape: "5本指（一体型）",
    waterproof: "防水インサート（Mammut DRY Tour）",
    insulation: "LOOP INSULATION（甲140g/m²・掌100g/m²）",
    weight: 202,
    weightNote: "公式の表記（サイズ・片手か両手かの記載なし）",
    sizes: "5〜11（色によってないサイズあり）",
    price: 15400,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.mammut.jp/items/1190-00511",
    point: "メーカーがスキー・スノーボード・スノーシューに向くとするグローブ。そで口を長く出せるロングカフで、雪が入りにくい形です。",
    tags: ["スキーにも", "雪が入りにくい"],
    pros: ["そで口が長く、ひもで締められるので雪が入りにくい", "落とさないためのリーシュ（ひも）つき", "手のひらはヤギ革で補強"],
    cons: ["インナーは取り外せない一体型", "重さは公式の表記（202g）だが、サイズや片手・両手の区別は書かれていない"],
    forWho: "スキーやスノーシュー、家族での雪遊びなど、雪の中で長く遊ぶ人。",
    src: [
      { label: "マムート公式オンラインストア（製品ページ）", url: "https://www.mammut.jp/items/1190-00511" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：13,090円（税込）（2026/12/17時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b09c99a.fd97ba63.5b09c99b.0e6928b3/?me_id=1248312&item_id=10917042&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Flafitte%2Fcabinet%2Fitem810%2F1190-00511-0001_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b09c99a.fd97ba63.5b09c99b.0e6928b3/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flafitte%2F1190-00511-0001%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "tnf-mountain-glove",
    brand: "ザ・ノース・フェイス",
    name: "マウンテングローブ NN62510",
    search: "ノースフェイス マウンテングローブ NN62510",
    level: "day",
    use: "雪山・スノースポーツ",
    shape: "5本指（一体型）",
    waterproof: "防水透湿インサート（GORE-TEX）",
    insulation: "プリマロフト ブラック 170g＋ゴールド 80g",
    weight: null,
    weightNote: "",
    sizes: "XS〜（くわしくはメーカーで確認）",
    price: 22000,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.goldwin.co.jp/ap/item/i/m/NN62510",
    point: "メーカーが「国内の冬期シーズン向けのスタンダードなスノーグローブ」とするモデル。ゴアテックスのインサートと、2種類のプリマロフト中わたを使っています。",
    tags: ["ゴアテックス"],
    pros: ["防水透湿のゴアテックスのインサート", "手のひらはヤギ革", "指先がタッチスクリーンに対応"],
    cons: ["22,000円と高め", "重さは公式ページに記載なし（未確認）", "インナーの取り外しについては記載なし"],
    forWho: "雪山からスキー場まで、冬のあいだ1双で広く使いたい人。",
    src: [
      { label: "ザ・ノース・フェイス公式ストア（製品ページ）", url: "https://www.goldwin.co.jp/ap/item/i/m/NN62510" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：22,000円（税込）（2026/12/17時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b09c9a4.bffbc8be.5b09c9a5.ec22ec6d/?me_id=1409587&item_id=10019453&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Ffusosports%2Fcabinet%2F26-27%2F9j%2F427tnf9004.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b09c9a4.bffbc8be.5b09c9a5.ec22ec6d/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ffusosports%2F427tnf9004%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "bd-soloist",
    brand: "ブラックダイヤモンド",
    name: "ソロイストグローブ BD73080",
    search: "ブラックダイヤモンド ソロイストグローブ BD73080",
    level: "deep",
    use: "厳冬期の雪山",
    shape: "5本指（インナー取り外し）",
    waterproof: "防水透湿インサート（BD.Dry）",
    insulation: "プリマロフト ゴールド クロスコア 170g/m²（甲）",
    weight: 261,
    weightNote: "Mサイズ（片手か両手かの記載なし）",
    sizes: "XS／S／M／L／XL",
    price: 20900,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.bluesheep.co.jp/store/g/gBD73080001003/",
    point: "代理店が「雪山用グローブのベストセラー」とする厳冬期向けのモデル。中のインナーを取り外せるので、テント泊でインナーだけ乾かせます。",
    tags: ["厳冬期", "インナー取り外し"],
    pros: ["インナーを外して乾かせる", "甲側にエアロゲル入りの中わた（プリマロフト ゴールド クロスコア）で、厳冬期向けの暖かさ", "手のひらはヤギ革で補強"],
    cons: ["261g（M）と、グリセードより約100g重い", "暖かいぶん厚みがあり、細かい作業はしにくくなる"],
    forWho: "厳冬期の雪山や、雪山でテント泊をする人。",
    src: [
      { label: "ブルーシープ公式ストア（製品ページ）", url: "https://www.bluesheep.co.jp/store/g/gBD73080001003/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：20,900円（税込、送料無料）（2026/12/17時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131135.3a3d3052.5a131136.ad042f49/?me_id=1421497&item_id=10005686&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fbasecamp-saga%2Fcabinet%2Fgoods24%2Fdir5%2F14012bkd2401.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131135.3a3d3052.5a131136.ad042f49/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbasecamp-saga%2F14012bkd2401%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "mammut-arctic-mitten",
    brand: "マムート",
    name: "アークティック ミトン",
    search: "マムート アークティック ミトン 1190-00061",
    level: "deep",
    use: "厳冬期の雪山",
    shape: "ミトン",
    waterproof: "防水メンブレンの記載なし（表地はパーテックス カンタム）",
    insulation: "プリマロフト ゴールド ラックス",
    weight: null,
    weightNote: "",
    sizes: "6〜11",
    price: 23100,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.mammut.jp/items/1190-00061",
    point: "指がまとまっているミトン（親指だけ分かれた形）。指どうしで温め合うので、5本指より暖かくなりやすい形です。中わたは化繊のプリマロフト ゴールド ラックス。",
    tags: ["ミトン", "厳冬期"],
    pros: ["ミトンなので、指が冷えにくい", "外しやすいように、中指・薬指にひもがついている", "そで口は面ファスナーで調節できる"],
    cons: ["ミトンなので、細かい作業やカメラ・スマホの操作はしにくい", "公式ページに防水メンブレンの記載がない（表地は「耐水性」とされている）", "公式ページの重さの表記（54g）が片手・両手のどちらか分からないため、表では未確認にしている"],
    forWho: "手が冷えやすい人や、厳冬期の稜線（尾根の上）など、とにかく暖かさがほしい人。",
    src: [
      { label: "マムート公式オンラインストア（製品ページ）", url: "https://www.mammut.jp/items/1190-00061" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：18,652円（税込）（2026/12/17時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b09c99a.fd97ba63.5b09c99b.0e6928b3/?me_id=1248312&item_id=10705951&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Flafitte%2Fcabinet%2F22ss_mammut%2F1190-00061-0001_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b09c99a.fd97ba63.5b09c99b.0e6928b3/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flafitte%2F1190-00061-0001%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "bd-guide",
    brand: "ブラックダイヤモンド",
    name: "ガイド BD7L001",
    search: "ブラックダイヤモンド ガイド グローブ BD7L001",
    level: "deep",
    use: "厳冬期・バックカントリースキー",
    shape: "5本指（インナー取り外し）",
    waterproof: "防水透湿インナー（GORE-TEX）",
    insulation: "プリマロフト ゴールド クロスコア 170g/m²（甲）＋ウール・フリース裏地",
    weight: null,
    weightNote: "",
    sizes: "XS／S／M／L／XL",
    price: 28600,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.bluesheep.co.jp/store/g/gBD7L001A01003/",
    point: "代理店によると「ブラックダイヤモンドで最も保温性の高いバックカントリースキーグローブ」。甲と手のひらがヤギ革で、取り外せるゴアテックスのインナーつきです。",
    tags: ["暖かさ重視", "インナー取り外し"],
    pros: ["ゴアテックスのインナーを取り外して乾かせる", "甲・手のひらともヤギ革で丈夫", "リストリーシュ（手首のひも）や、革用のワックスつき"],
    cons: ["28,600円と、7モデルの中でいちばん高い", "重さは公式ページで確認できず（未確認）"],
    forWho: "厳冬期の雪山やバックカントリースキーで、暖かさと丈夫さを両方ほしい人。",
    src: [
      { label: "ブルーシープ公式ストア（製品ページ）", url: "https://www.bluesheep.co.jp/store/g/gBD7L001A01003/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：28,600円（税込、送料無料）（2026/12/17時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10028752&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem272%2Fitem_b17069_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fb17069%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];
