let ctx;

function init() {
  let canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d"); // 描画コンテキスト取得

  // 1秒ごとに drawClock 関数を繰り返し実行する
  setInterval(drawClock, 1000);
  
  // 最初の一回をすぐに実行
  drawClock();
}

function drawClock() {
  // 前の描画を消去してキャンバスをクリアにする
  ctx.clearRect(0, 0, 200, 200);

  // --- 1. 時計の枠線（外側の円）を描く ---
  ctx.beginPath();
  ctx.arc(100, 100, 70, 0, Math.PI * 2); // 半径70の円
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 3;
  ctx.stroke();

  // --- 2. 12個の目盛りを描く（元のコードを移植） ---
  ctx.lineWidth = 1; // 目盛りの線の太さ
  for (let i = 0; i < 12; i++) {
    ctx.save(); 
    let r = (Math.PI / 6) * i;
    ctx.translate(100, 100); 
    ctx.rotate(r); 

    ctx.beginPath(); 
    ctx.moveTo(0, -65); // 枠線に少し近づけました
    ctx.lineTo(0, -55);
    ctx.stroke(); 

    ctx.restore(); 
  }

  // --- 3. 現在時刻を取得して針の角度を計算する ---
  let now = new Date();
  let hr = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();

  // 12時間制に変換
  hr = hr % 12;

  // それぞれの針の角度（ラジアン）を計算
  // 秒針: 1周(Math.PI*2) を 60秒で割る
  let radSec = (Math.PI / 30) * sec; 
  // 分針: 60分で1周 + 秒の進み具合も少しプラス
  let radMin = (Math.PI / 30) * min + (Math.PI / 1800) * sec;
  // 時針: 12時間で1周 + 分の進み具合も少しプラス
  let radHr  = (Math.PI / 6) * hr + (Math.PI / 360) * min;

  // --- 4. 針を描画する ---
  
  // 時針 (短くて太い)
  drawHand(radHr, 40, 5, "#333");

  // 分針 (長くて少し太い)
  drawHand(radMin, 60, 3, "#666");

  // 秒針 (長くて細い / 赤色)
  drawHand(radSec, 65, 1, "#ff0000");
  
  // --- 5. 中心に小さな丸を重ねる（針の結合部を隠す） ---
  ctx.beginPath();
  ctx.arc(100, 100, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#333";
  ctx.fill();
}

// 針を描くための共通パーツ関数
function drawHand(angle, length, width, color) {
  ctx.save();
  ctx.translate(100, 100); // 中心に移動
  ctx.rotate(angle);       // 計算した角度分だけ回転
  
  ctx.beginPath();
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.lineCap = "round";   // 針の先端を丸める
  ctx.moveTo(0, 10);       // 中心より少し後ろ側から
  ctx.lineTo(0, -length);  // 前方（上方向）へ伸ばす
  ctx.stroke();
  
  ctx.restore();
}