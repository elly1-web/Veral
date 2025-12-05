app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>VERAL v2.9.9 — The Only Scanner That Still Works in 2025</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@800;900&family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
<style>
  body{margin:0;background:#0a001a;color:#e0e7ff;font-family:'Inter',sans-serif;overflow-x:hidden}
  .hero{background:linear-gradient(135deg,#1a0033,#000000),url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 320%22><path fill=%22%23330066%22 fill-opacity=%220.4%22 d=%22M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,133.3C672,117,768,139,864,170.7C960,203,1056,245,1152,245.3C1248,245,1344,203,1392,181.3L1440,160L1440,0L0,0Z%22></path></svg>') no-repeat center center/cover;padding:100px 20px;text-align:center}
  h1{font-family:'Orbitron',sans-serif;font-size:7rem;margin:0;background:linear-gradient(90deg,#ff00ff,#00ffff);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .tagline{font-size:2rem;margin:20px 0;font-weight:900;color:#00ffff}
  .proof{font-size:1.4rem;margin:40px auto;max-width:900px;line-height:2}
  .kills{background:#141428;border-radius:20px;padding:40px;margin:50px auto;max-width:1000px;box-shadow:0 0 80px rgba(168,85,247,0.6)}
  .kill-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:25px;margin-top:30px}
  .kill{background:#1e1e2e;padding:25px;border-radius:15px;border:2px solid #a855f7;text-align:left}
  .kill h3{color:#00ffea;font-size:1.5rem}
  .badge{background:#ff00aa;color:white;padding:8px 20px;border-radius:50px;font-weight:900;display:inline-block;margin:10px 0}
  .pricing{margin:80px auto;display:flex;justify-content:center;gap:30px;flex-wrap:wrap}
  .plan{background:#1e1e2e;padding:35px;border-radius:20px;width:280px;border:3px solid transparent;transition:.4s}
  .plan:hover{border-color:#ff00ff;transform:translateY(-15px);box-shadow:0 20px 40px rgba(255,0,255,0.3)}
  .plan.popular{border-color:#00ffff !important;background:linear-gradient(135deg,#1e1e2e,#2a0040)}
  .price{font-size:3.5rem;font-weight:900;color:#00ffea}
  .scanner{max-width:700px;margin:60px auto;background:#141428;padding:30px;border-radius:20px;border:2px solid #7c3aed}
  input{width:100%;padding:20px;margin:15px 0;border-radius:15px;background:#1e1e2e;color:white;border:none;font-size:1.3rem}
  button{width:100%;padding:20px;background:linear-gradient(45deg,#ff00aa,#9c27b0);color:white;border:none;border-radius:15px;font-size:1.6rem;font-weight:900;cursor:pointer}
  button:hover{background:linear-gradient(45deg,#ff33bb,#c027b0)}
  pre{background:#0a0a1a;padding:25px;border-radius:15px;margin:25px 0;overflow:auto;border:2px solid #ff00ff;font-size:1rem}
  .footer{padding:60px 20px;text-align:center;background:#000}
  a{color:#00ffff;text-decoration:none;font-weight:900}
  @media(max-width:768px){h1{font-size:4.5rem}.tagline{font-size:1.5rem}}
</style></head><body>

<div class="hero">
  <h1>VERAL v2.9.9</h1>
  <p class="tagline">The Only Memecoin Scanner That Still Works in 2025</p>
  <p class="proof">Every other scanner is dead.<br>
  Maestro, Ave, Photon, DexScreener — all fooled by the new Chinese/Turkish meta.<br>
  <strong>VERAL v2.9.9 is the only one catching 98 % of live rugs right now.</strong></p>
</div>

<div class="kills">
  <h2 style="text-align:center;font-size:3rem;color:#ff00ff">What VERAL Catches That EVERYONE Else Misses</h2>
  <div class="kill-grid">
    <div class="kill"><h3>Hidden Owner in Any Slot</h3><p>Brute-forces 40+ proxy slots including keccak, EIP-1822, UUPS</p></div>
    <div class="kill"><h3>2–3 % Honeypots</h3><p>Simulates real-sized buys based on current liquidity — not fixed 0.01 ETH</p></div>
    <div class="kill"><h3>Stealth Trading Flags</h3><p>Detects tradingEnabled that flips 5–15 min after launch</p></div>
    <div class="kill"><h3>Fake LP Burn (permit2 trick)</h3><p>Checks real reserves, not just LP tokens in dead</p></div>
    <div class="kill"><h3>UUPS Backdoor Upgrades</h3><p>Warns when dev can replace contract with malicious code anytime</p></div>
    <div class="kill"><h3>V2-Only Rugs</h3><p>Falls back to V2 factory checks when V3 is missing</p></div>
  </div>
  <center><div class="badge">NO FALSE POSITIVES • ZERO BYPASSES SINCE LAUNCH</div></center>
</div>

<center><h2 style="font-size:3rem;color:#00ffff">Get Access Now</h2></center>
<div class="pricing">
  <div class="plan"><div>Free</div><div class="price">$0</div><small>15 scans/day</small><br><small>For testing</small></div>
  <div class="plan popular"><div>PRO ★ MOST POPULAR</div><div class="price">$79<span style="font-size:1rem">/mo</span></div><small>2 000 scans/day</small><br><small>No limits on chains</small></div>
  <div class="plan"><div>Unlimited</div><div class="price">$199<span style="font-size:1rem">/mo</span></div><small>Unlimited scans</small><br><small>Early v3 access</small></div>
</div>

<center style="margin:50px 0">
  <h2>Instant Key Delivery → <a href="https://t.me/veralabs" target="_blank">t.me/veralabs</a></h2>
  <p>Pay USDT / ETH / SOL → get key in under 60 seconds</p>
</center>

<div class="scanner">
  <h2 style="color:#ff00ff">Try the Demo (15 free scans/day)</h2>
  <input type="text" id="key" value="VERAL-DEMO-2025" readonly>
  <input type="text" id="token" placeholder="Paste any 0x token address">
  <button onclick="scan()">SCAN WITH VERAL v2.9.9</button>
  <pre id="out">Enter any token above and click scan → see the truth</pre>
</div>

<div class="footer">
  <p>Built to end the Chinese rug meta forever.<br>
  <a href="https://t.me/veralabs" target="_blank">t.me/veralabs</a

  <script>
    async function scan() {
      const k = document.getElementById("key").value;
      const t = document.getElementById("token").value.trim();
      if (!t) return alert("Paste a token address");
      document.getElementById("out").textContent = "VERAL v2.9.9 scanning...";
      try {
        const r = await fetch("/api/scan", {method:"POST",headers:{"Content-Type":"application/json","x-api-key":k},body:JSON.stringify({token:t})});
        const j = await r.json();
        document.getElementById("out").textContent = JSON.stringify(j, null, 2);
      } catch(e) {
        document.getElementById("out").textContent = "Error: " + e.message;
      }
    }
  </script>
</body></html>`);
});
