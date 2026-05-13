import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Blackforest Classic",
    desc: "Kue blackforest original dengan lapisan cherry, krim, dan coklat serut",
    sizes: [
      { label: "16 cm (4–6 porsi)", price: 145000 },
      { label: "20 cm (8–10 porsi)", price: 210000 },
      { label: "24 cm (14–16 porsi)", price: 295000 },
    ],
    emoji: "🎂",
    badge: "Terlaris",
  },
  {
    id: 2,
    name: "Blackforest Royal",
    desc: "Versi premium dengan double cream, cherry impor, dan dark chocolate Belgia",
    sizes: [
      { label: "16 cm (4–6 porsi)", price: 185000 },
      { label: "20 cm (8–10 porsi)", price: 265000 },
      { label: "24 cm (14–16 porsi)", price: 360000 },
    ],
    emoji: "👑",
    badge: "Premium",
  },
  {
    id: 3,
    name: "Blackforest Moist",
    desc: "Versi ekstra lembab dengan genoise sponge dan kirsch cherry syrup",
    sizes: [
      { label: "16 cm (4–6 porsi)", price: 160000 },
      { label: "20 cm (8–10 porsi)", price: 230000 },
      { label: "24 cm (14–16 porsi)", price: 320000 },
    ],
    emoji: "✨",
    badge: "Favorit",
  },
  {
    id: 4,
    name: "Blackforest Tiramisu Fusion",
    desc: "Perpaduan unik blackforest dan tiramisu — lapisan kopi, mascarpone, dan cherry",
    sizes: [
      { label: "16 cm (4–6 porsi)", price: 195000 },
      { label: "20 cm (8–10 porsi)", price: 275000 },
      { label: "24 cm (14–16 porsi)", price: 375000 },
    ],
    emoji: "☕",
    badge: "Baru",
  },
];

const paymentMethods = [
  { id: "transfer", label: "Transfer Bank", icon: "🏦", detail: "BCA / Mandiri / BRI" },
  { id: "qris", label: "QRIS", icon: "📱", detail: "Semua e-wallet & m-banking" },
  { id: "cod", label: "COD", icon: "💵", detail: "Bayar saat diterima" },
  { id: "gateway", label: "Payment Gateway", icon: "💳", detail: "Midtrans / Xendit" },
];

const deliveryMethods = [
  { id: "pickup", label: "Ambil Sendiri", icon: "🏪", detail: "Gratis, sesuai jam toko", fee: 0 },
  { id: "gosend", label: "GoSend", icon: "🛵", detail: "Estimasi harga sesuai jarak", fee: null },
  { id: "grab", label: "GrabExpress", icon: "🟢", detail: "Estimasi harga sesuai jarak", fee: null },
];

const STEPS = ["Pilih Kue", "Detail Pesanan", "Pengiriman & Bayar", "Konfirmasi"];

function formatRupiah(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

export default function App() {
  const [step, setStep] = useState(0);
  const [cart, setCart] = useState(null); // { productId, sizeIdx, qty, note, writing }
  const [delivery, setDelivery] = useState(null);
  const [payment, setPayment] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", address: "", pickupDate: "", pickupTime: "" });
  const [orderDone, setOrderDone] = useState(false);

  const selectedProduct = cart ? products.find(p => p.id === cart.productId) : null;
  const selectedSize = cart && selectedProduct ? selectedProduct.sizes[cart.sizeIdx] : null;
  const subtotal = cart && selectedSize ? selectedSize.price * cart.qty : 0;

  function handleSelectProduct(pid, sidx) {
    setCart({ productId: pid, sizeIdx: sidx, qty: 1, note: "", writing: "" });
  }

  function goNext() { setStep(s => Math.min(s + 1, 3)); }
  function goBack() { setStep(s => Math.max(s - 1, 0)); }

  function submitOrder() { setOrderDone(true); setStep(3); }

  const badgeColors = { "Terlaris": "#e63946", "Premium": "#6d28d9", "Favorit": "#d97706", "Baru": "#0891b2" };

  if (orderDone) {
    return (
      <div style={styles.root}>
        <div style={styles.successWrap}>
          <div style={styles.successIcon}>🎉</div>
          <h2 style={styles.successTitle}>Pesanan Diterima!</h2>
          <p style={styles.successSub}>Terima kasih, <strong>{form.name}</strong>! Pesanan Anda sedang diproses.</p>
          <div style={styles.successCard}>
            <div style={styles.successRow}><span>Produk</span><span>{selectedProduct?.name}</span></div>
            <div style={styles.successRow}><span>Ukuran</span><span>{selectedSize?.label}</span></div>
            <div style={styles.successRow}><span>Jumlah</span><span>{cart?.qty} pcs</span></div>
            {cart?.writing && <div style={styles.successRow}><span>Tulisan Kue</span><span>"{cart.writing}"</span></div>}
            <div style={styles.successRow}><span>Pengiriman</span><span>{deliveryMethods.find(d => d.id === delivery)?.label}</span></div>
            <div style={styles.successRow}><span>Pembayaran</span><span>{paymentMethods.find(p => p.id === payment)?.label}</span></div>
            <div style={{...styles.successRow, fontWeight: 700, borderTop: "1px solid #e8ddd4", paddingTop: 10, marginTop: 6}}>
              <span>Total</span><span style={{color:"#7c3f1e"}}>{formatRupiah(subtotal)}</span>
            </div>
          </div>
          <p style={{fontSize:13, color:"#9e7a6a", marginTop:16, textAlign:"center"}}>
            Tim kami akan menghubungi Anda melalui WhatsApp ke <strong>{form.phone}</strong> untuk konfirmasi.
          </p>
          <button style={styles.btnPrimary} onClick={() => { setOrderDone(false); setStep(0); setCart(null); setDelivery(null); setPayment(null); setForm({name:"",phone:"",address:"",pickupDate:"",pickupTime:""}); }}>
            Pesan Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.root}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logo}>🍒 La Forêt Noire</div>
        <div style={styles.tagline}>Handcrafted Blackforest Cakes</div>
      </div>

      {/* Stepper */}
      <div style={styles.stepper}>
        {STEPS.map((s, i) => (
          <div key={i} style={styles.stepItem}>
            <div style={{ ...styles.stepDot, background: i <= step ? "#7c3f1e" : "#e8ddd4", color: i <= step ? "#fff" : "#bca99a" }}>
              {i < step ? "✓" : i + 1}
            </div>
            <span style={{ ...styles.stepLabel, color: i === step ? "#7c3f1e" : "#bca99a", fontWeight: i === step ? 700 : 400 }}>{s}</span>
            {i < STEPS.length - 1 && <div style={{ ...styles.stepLine, background: i < step ? "#7c3f1e" : "#e8ddd4" }} />}
          </div>
        ))}
      </div>

      {/* Step 0: Katalog */}
      {step === 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Pilih Kue Anda</h2>
          <p style={styles.sectionSub}>Semua dibuat fresh to order, sehari sebelum pengiriman</p>
          <div style={styles.grid}>
            {products.map(p => (
              <div key={p.id} style={{...styles.card, border: cart?.productId === p.id ? "2px solid #7c3f1e" : "2px solid transparent"}}>
                <div style={styles.cardEmoji}>{p.emoji}</div>
                <div style={{position:"absolute", top:12, right:12, background: badgeColors[p.badge], color:"#fff", borderRadius:20, fontSize:11, padding:"3px 10px", fontWeight:700}}>{p.badge}</div>
                <div style={styles.cardName}>{p.name}</div>
                <div style={styles.cardDesc}>{p.desc}</div>
                <div style={styles.sizeList}>
                  {p.sizes.map((sz, si) => (
                    <button
                      key={si}
                      style={{ ...styles.sizeBtn, background: (cart?.productId === p.id && cart?.sizeIdx === si) ? "#7c3f1e" : "#f5ede8", color: (cart?.productId === p.id && cart?.sizeIdx === si) ? "#fff" : "#7c3f1e" }}
                      onClick={() => handleSelectProduct(p.id, si)}
                    >
                      <span style={{fontSize:12}}>{sz.label}</span>
                      <span style={{fontWeight:700}}>{formatRupiah(sz.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={styles.navRow}>
            <span />
            <button style={{...styles.btnPrimary, opacity: cart ? 1 : 0.4}} disabled={!cart} onClick={goNext}>
              Lanjut →
            </button>
          </div>
        </div>
      )}

      {/* Step 1: Detail Pesanan */}
      {step === 1 && cart && selectedProduct && selectedSize && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Detail Pesanan</h2>
          <div style={styles.summaryBox}>
            <span style={{fontSize:28}}>{selectedProduct.emoji}</span>
            <div>
              <div style={{fontWeight:700, color:"#3d1f0a"}}>{selectedProduct.name}</div>
              <div style={{fontSize:13, color:"#9e7a6a"}}>{selectedSize.label} — {formatRupiah(selectedSize.price)}</div>
            </div>
          </div>

          <label style={styles.label}>Jumlah</label>
          <div style={styles.qtyRow}>
            <button style={styles.qtyBtn} onClick={() => setCart(c => ({...c, qty: Math.max(1, c.qty-1)}))} >−</button>
            <span style={styles.qtyNum}>{cart.qty}</span>
            <button style={styles.qtyBtn} onClick={() => setCart(c => ({...c, qty: c.qty+1}))}>+</button>
            <span style={{marginLeft:16, color:"#7c3f1e", fontWeight:700}}>{formatRupiah(subtotal)}</span>
          </div>

          <label style={styles.label}>Tulisan di Kue <span style={{fontWeight:400, color:"#bca99a"}}>(opsional)</span></label>
          <input style={styles.input} placeholder='cth: "Selamat Ulang Tahun, Budi!"' value={cart.writing} onChange={e => setCart(c => ({...c, writing: e.target.value}))} />

          <label style={styles.label}>Catatan Khusus <span style={{fontWeight:400, color:"#bca99a"}}>(opsional)</span></label>
          <textarea style={{...styles.input, minHeight:72, resize:"vertical"}} placeholder="cth: cherry diperbanyak, tidak pakai alkohol, dll" value={cart.note} onChange={e => setCart(c => ({...c, note: e.target.value}))} />

          <label style={styles.label}>Nama Pemesan</label>
          <input style={styles.input} placeholder="Nama lengkap" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />

          <label style={styles.label}>Nomor WhatsApp</label>
          <input style={styles.input} placeholder="08xxxxxxxxxx" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />

          <div style={styles.navRow}>
            <button style={styles.btnSecondary} onClick={goBack}>← Kembali</button>
            <button style={{...styles.btnPrimary, opacity: form.name && form.phone ? 1 : 0.4}} disabled={!form.name || !form.phone} onClick={goNext}>Lanjut →</button>
          </div>
        </div>
      )}

      {/* Step 2: Pengiriman & Pembayaran */}
      {step === 2 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Pengiriman & Pembayaran</h2>

          <label style={styles.label}>Metode Pengiriman</label>
          <div style={styles.optionList}>
            {deliveryMethods.map(d => (
              <div key={d.id} style={{...styles.optionCard, border: delivery === d.id ? "2px solid #7c3f1e" : "2px solid #e8ddd4"}} onClick={() => setDelivery(d.id)}>
                <span style={{fontSize:24}}>{d.icon}</span>
                <div>
                  <div style={{fontWeight:700, color:"#3d1f0a"}}>{d.label}</div>
                  <div style={{fontSize:12, color:"#9e7a6a"}}>{d.detail}</div>
                </div>
                {delivery === d.id && <span style={{marginLeft:"auto", color:"#7c3f1e", fontSize:20}}>✓</span>}
              </div>
            ))}
          </div>

          {delivery === "pickup" && (
            <>
              <label style={styles.label}>Tanggal Ambil</label>
              <input type="date" style={styles.input} value={form.pickupDate} onChange={e => setForm(f => ({...f, pickupDate: e.target.value}))} />
              <label style={styles.label}>Jam Ambil</label>
              <input type="time" style={styles.input} value={form.pickupTime} onChange={e => setForm(f => ({...f, pickupTime: e.target.value}))} />
            </>
          )}

          {(delivery === "gosend" || delivery === "grab") && (
            <>
              <label style={styles.label}>Alamat Pengiriman</label>
              <textarea style={{...styles.input, minHeight:72, resize:"vertical"}} placeholder="Alamat lengkap, patokan, kec/kota" value={form.address} onChange={e => setForm(f => ({...f, address: e.target.value}))} />
              <label style={styles.label}>Tanggal & Waktu Pengiriman</label>
              <div style={{display:"flex", gap:10}}>
                <input type="date" style={{...styles.input, flex:1}} value={form.pickupDate} onChange={e => setForm(f => ({...f, pickupDate: e.target.value}))} />
                <input type="time" style={{...styles.input, flex:1}} value={form.pickupTime} onChange={e => setForm(f => ({...f, pickupTime: e.target.value}))} />
              </div>
              <div style={styles.infoBox}>🛵 Ongkos kirim dihitung saat booking {delivery === "gosend" ? "GoSend" : "GrabExpress"} dan akan dikonfirmasi via WhatsApp.</div>
            </>
          )}

          <label style={{...styles.label, marginTop:20}}>Metode Pembayaran</label>
          <div style={styles.optionList}>
            {paymentMethods.map(pm => (
              <div key={pm.id} style={{...styles.optionCard, border: payment === pm.id ? "2px solid #7c3f1e" : "2px solid #e8ddd4"}} onClick={() => setPayment(pm.id)}>
                <span style={{fontSize:24}}>{pm.icon}</span>
                <div>
                  <div style={{fontWeight:700, color:"#3d1f0a"}}>{pm.label}</div>
                  <div style={{fontSize:12, color:"#9e7a6a"}}>{pm.detail}</div>
                </div>
                {payment === pm.id && <span style={{marginLeft:"auto", color:"#7c3f1e", fontSize:20}}>✓</span>}
              </div>
            ))}
          </div>

          {/* Order Summary */}
          {cart && selectedProduct && selectedSize && (
            <div style={styles.orderSummary}>
              <div style={{fontWeight:700, marginBottom:8, color:"#3d1f0a"}}>Ringkasan Pesanan</div>
              <div style={styles.sumRow}><span>{selectedProduct.name} × {cart.qty}</span><span>{formatRupiah(subtotal)}</span></div>
              <div style={styles.sumRow}><span>Ongkos Kirim</span><span>{delivery === "pickup" ? "Gratis" : "Dikonfirmasi"}</span></div>
              <div style={{...styles.sumRow, fontWeight:700, borderTop:"1px solid #e8ddd4", paddingTop:8, marginTop:4, fontSize:15}}>
                <span>Total</span><span style={{color:"#7c3f1e"}}>{formatRupiah(subtotal)}{delivery !== "pickup" ? " + ongkir" : ""}</span>
              </div>
            </div>
          )}

          <div style={styles.navRow}>
            <button style={styles.btnSecondary} onClick={goBack}>← Kembali</button>
            <button
              style={{...styles.btnPrimary, opacity: delivery && payment ? 1 : 0.4}}
              disabled={!delivery || !payment}
              onClick={submitOrder}
            >
              Pesan Sekarang 🎂
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  root: { minHeight: "100vh", background: "#fdf6f0", fontFamily: "'Georgia', serif", maxWidth: 640, margin: "0 auto", paddingBottom: 48 },
  header: { background: "linear-gradient(135deg, #3d1f0a 0%, #7c3f1e 60%, #a0522d 100%)", padding: "36px 24px 28px", textAlign: "center" },
  logo: { fontSize: 28, fontWeight: 700, color: "#fff", letterSpacing: 1 },
  tagline: { fontSize: 13, color: "#f5c9a0", marginTop: 4, letterSpacing: 2, textTransform: "uppercase" },
  stepper: { display: "flex", alignItems: "center", justifyContent: "center", padding: "20px 16px 8px", gap: 0, flexWrap: "wrap", gap: 2 },
  stepItem: { display: "flex", alignItems: "center", gap: 4 },
  stepDot: { width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 },
  stepLabel: { fontSize: 11, whiteSpace: "nowrap" },
  stepLine: { width: 20, height: 2, marginLeft: 4 },
  section: { padding: "24px 20px" },
  sectionTitle: { fontSize: 22, fontWeight: 700, color: "#3d1f0a", marginBottom: 4 },
  sectionSub: { fontSize: 13, color: "#9e7a6a", marginBottom: 20 },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 },
  card: { background: "#fff", borderRadius: 16, padding: "18px 14px 14px", position: "relative", boxShadow: "0 2px 12px #e8d3c820", cursor: "pointer", transition: "box-shadow 0.2s" },
  cardEmoji: { fontSize: 36, marginBottom: 6 },
  cardName: { fontWeight: 700, color: "#3d1f0a", fontSize: 14, marginBottom: 4 },
  cardDesc: { fontSize: 12, color: "#9e7a6a", marginBottom: 10, lineHeight: 1.5 },
  sizeList: { display: "flex", flexDirection: "column", gap: 6 },
  sizeBtn: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 10px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, transition: "all 0.15s" },
  navRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 },
  btnPrimary: { background: "#7c3f1e", color: "#fff", border: "none", borderRadius: 12, padding: "13px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "Georgia, serif" },
  btnSecondary: { background: "#f5ede8", color: "#7c3f1e", border: "none", borderRadius: 12, padding: "13px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif" },
  summaryBox: { display: "flex", gap: 14, alignItems: "center", background: "#fff", borderRadius: 12, padding: "14px 16px", marginBottom: 20, boxShadow: "0 2px 8px #e8d3c820" },
  label: { display: "block", fontWeight: 700, color: "#3d1f0a", fontSize: 13, marginBottom: 6, marginTop: 14 },
  input: { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e8ddd4", fontSize: 14, fontFamily: "Georgia, serif", background: "#fff", color: "#3d1f0a", boxSizing: "border-box", outline: "none" },
  qtyRow: { display: "flex", alignItems: "center", gap: 12 },
  qtyBtn: { width: 36, height: 36, borderRadius: 8, border: "none", background: "#f5ede8", color: "#7c3f1e", fontSize: 20, fontWeight: 700, cursor: "pointer" },
  qtyNum: { fontSize: 20, fontWeight: 700, color: "#3d1f0a", minWidth: 28, textAlign: "center" },
  optionList: { display: "flex", flexDirection: "column", gap: 10 },
  optionCard: { display: "flex", alignItems: "center", gap: 14, background: "#fff", borderRadius: 12, padding: "13px 16px", cursor: "pointer", transition: "border 0.15s" },
  infoBox: { background: "#fef9c3", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#92400e", marginTop: 10 },
  orderSummary: { background: "#fff", borderRadius: 12, padding: "16px 18px", marginTop: 24, boxShadow: "0 2px 8px #e8d3c820" },
  sumRow: { display: "flex", justifyContent: "space-between", fontSize: 14, color: "#5a3520", marginBottom: 4 },
  successWrap: { minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 28 },
  successIcon: { fontSize: 64, marginBottom: 12 },
  successTitle: { fontSize: 26, fontWeight: 700, color: "#3d1f0a", marginBottom: 6 },
  successSub: { fontSize: 15, color: "#7c3f1e", marginBottom: 20, textAlign: "center" },
  successCard: { background: "#fff", borderRadius: 14, padding: "18px 20px", width: "100%", maxWidth: 380, boxShadow: "0 2px 12px #e8d3c820", marginBottom: 8 },
  successRow: { display: "flex", justifyContent: "space-between", fontSize: 14, color: "#5a3520", marginBottom: 8 },
};
