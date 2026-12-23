// 価格の表示（全ページ共通）
// data.js の各商品に次の項目を入れると、価格の下に種類と確認日が出ます。
//   price:     税込の価格（数字）。分からないときは null →「未確認」
//   priceType: "official" … メーカー・日本の代理店の公式ストアの通常価格（公式価格）
//              "ref"      … 公式ストアに価格がないとき、楽天の店に出ていた価格（参考価格）
//              "media"    … 公式ストアに価格がなく、雑誌サイトの記事に載っていた価格
//              "bag"      … 福袋の販売価格（福袋には公式の通常価格がないため）
//   priceDate: 確認した日 "2026-12-23"
//   priceSrc:  確認したページのURL（画面には出しません。出典の記録用）
//   priceNote: ひとこと補足（任意）
//   priceFrom: true なら「〜」をつける（種類によって価格がちがうとき）
window.PRICE_LABEL = {
  official: "公式価格",
  ref: "参考価格（楽天の店）",
  media: "参考価格（雑誌サイトの記事）",
  bag: "福袋の販売価格"
};
window.priceDateText = function (d) {
  if (!d) return "";
  var m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? Number(m[2]) + "月" + Number(m[3]) + "日時点" : String(d);
};
window.priceHTML = function (item) {
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  if (item.price == null) return '未確認' + (item.priceNote ? '<small class="sub price-kind">' + esc(item.priceNote) + "</small>" : "");
  var kind = [window.PRICE_LABEL[item.priceType] || "", window.priceDateText(item.priceDate)].filter(Boolean).join("<br>");
  var note = item.priceNote ? "<br>" + esc(item.priceNote) : "";
  return item.price.toLocaleString("ja-JP") + "円" + (item.priceFrom ? "〜" : "") + (kind || note ? '<small class="sub price-kind">' + kind.split("<br>").map(esc).join("<br>") + note + "</small>" : "");
};
