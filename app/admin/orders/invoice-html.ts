type InvoiceOrder = {
  id: number
  created_at: string
  status: string
  total: number
  subtotal: number
  shipping_cost: number
  tax: number
  shipping_address: Record<string, string> | null
  payment_method: string | null
  profile: { full_name: string | null; phone: string | null } | null
  items: {
    id: number
    qty: number
    price_at_purchase: number
    product: { id: number; name: string; image_url: string } | null
  }[]
}

const PAYMENT_FR: Record<string, string> = {
  card:   'Carte Bancaire',
  mtn:    'MTN Mobile Money',
  orange: 'Orange Money',
  paypal: 'PayPal',
  pod:    'Paiement à la livraison',
}

const PAYMENT_EN: Record<string, string> = {
  card:   'Bank Card',
  mtn:    'MTN Mobile Money',
  orange: 'Orange Money',
  paypal: 'PayPal',
  pod:    'Cash on Delivery',
}

function fcfa(n: number) {
  return Number(n).toLocaleString('fr-CM') + ' FCFA'
}

export function generateInvoiceHTML(order: InvoiceOrder, lang: 'en' | 'fr' = 'fr'): string {
  const isFr  = lang === 'fr'
  const addr  = order.shipping_address ?? {}
  const name  = (addr.firstName && addr.lastName)
    ? `${addr.firstName} ${addr.lastName}`
    : (order.profile?.full_name ?? (isFr ? 'Client' : 'Customer'))
  const phone   = addr.phone  || order.profile?.phone  || ''
  const email   = addr.email  || ''
  const street  = addr.address || ''
  const region  = [addr.region, addr.zip].filter(Boolean).join(' ')
  const date    = new Date(order.created_at)
  const dateStr = isFr
    ? date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  const invoiceNo = `ND-${String(order.id).slice(-8)}`
  const payMap    = isFr ? PAYMENT_FR : PAYMENT_EN
  const payment   = payMap[order.payment_method ?? ''] ?? order.payment_method ?? '—'

  // Labels
  const L = isFr ? {
    title:        'FACTURE',
    printBtn:     '⬇ Télécharger / Imprimer PDF',
    seller:       'Vendeur',
    billTo:       'Facturé à',
    country:      'Cameroun',
    designation:  'Désignation du produit',
    qty:          'Qté',
    unitPrice:    'Prix unitaire',
    total:        'Total',
    noItems:      'Aucun article',
    subtotal:     'Sous-total HT',
    shipping:     'Frais de livraison',
    tax:          'TVA (5%)',
    grandTotal:   'TOTAL TTC',
    payment:      'Mode de paiement',
    thankYou:     'Merci pour votre commande !',
    footer:       'NADO Electronics — Votre partenaire technologique de confiance au Cameroun',
    legalNote:    'Ce document tient lieu de facture conformément à la législation fiscale en vigueur.',
    statusLabel:  'Statut de la commande :',
    dateLabel:    'Date :',
    invoiceNum:   'N°',
  } : {
    title:        'INVOICE',
    printBtn:     '⬇ Download / Print PDF',
    seller:       'Seller',
    billTo:       'Bill To',
    country:      'Cameroon',
    designation:  'Product',
    qty:          'Qty',
    unitPrice:    'Unit Price',
    total:        'Total',
    noItems:      'No items',
    subtotal:     'Subtotal',
    shipping:     'Shipping',
    tax:          'Tax (5%)',
    grandTotal:   'GRAND TOTAL',
    payment:      'Payment Method',
    thankYou:     'Thank you for your order!',
    footer:       'NADO Electronics — Your trusted technology partner in Cameroon',
    legalNote:    'This document serves as an official invoice in accordance with applicable tax regulations.',
    statusLabel:  'Order status:',
    dateLabel:    'Date:',
    invoiceNum:   'No.',
  }

  const rows = order.items.map(item => {
    const pname = item.product?.name ?? `Product #${item.id}`
    const pu    = fcfa(item.price_at_purchase)
    const total = fcfa(item.price_at_purchase * item.qty)
    return `
      <tr>
        <td class="td-name">${pname}</td>
        <td class="td-c">${item.qty}</td>
        <td class="td-r">${pu}</td>
        <td class="td-r td-bold">${total}</td>
      </tr>`
  }).join('')

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<title>${L.title} ${invoiceNo}</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Segoe UI',Arial,sans-serif;color:#1a1a2e;background:#fff;font-size:13px;line-height:1.55}

  /* ── print action bar ── */
  .bar{position:fixed;top:0;left:0;right:0;background:#001D39;color:#fff;padding:10px 28px;display:flex;justify-content:space-between;align-items:center;z-index:200;gap:12px}
  .bar-title{font-size:13px;font-weight:600;opacity:.85}
  .bar-btn{background:#7BBDE8;color:#001D39;border:none;font-size:13px;font-weight:700;padding:8px 22px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:6px;transition:background .15s}
  .bar-btn:hover{background:#9dd0ef}
  .spacer{height:52px}

  /* ── page ── */
  .page{max-width:800px;margin:0 auto;padding:52px 60px 60px}

  /* ── header — 3-column grid so title is truly centered ── */
  .hdr{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding-bottom:28px;margin-bottom:36px;border-bottom:2.5px solid #001D39}
  .logo{display:flex;align-items:center;gap:12px}
  .logo-icon{width:42px;height:42px;background:linear-gradient(135deg,#7BBDE8,#4a9fd4);border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#fff;flex-shrink:0}
  .logo-name{font-size:22px;font-weight:800;color:#001D39;letter-spacing:-.5px}
  .logo-sub{font-size:10px;color:#7BBDE8;letter-spacing:.15em;text-transform:uppercase;margin-top:2px}
  .title-center{text-align:center}
  .title-center h1{font-size:30px;font-weight:900;color:#001D39;letter-spacing:-1px}
  .title-right{text-align:right}
  .title-right .inv-num{font-family:monospace;font-size:13px;color:#64748b}
  .title-right .inv-date{font-size:12px;color:#94a3b8;margin-top:3px}

  /* ── parties ── */
  .parties{display:flex;gap:40px;margin-bottom:40px}
  .party{flex:1}
  .party-lbl{font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#94a3b8;margin-bottom:9px}
  .party-name{font-size:15px;font-weight:700;color:#001D39;margin-bottom:5px}
  .party-info{font-size:12px;color:#64748b;line-height:1.75}

  /* ── table ── */
  .tbl-wrap{margin-bottom:32px}
  table{width:100%;border-collapse:collapse}
  thead tr{background:#001D39}
  th{color:#fff;font-size:10px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;padding:11px 14px;text-align:left}
  th.th-c{text-align:center}
  th.th-r{text-align:right}
  tbody tr{border-bottom:1px solid #f1f5f9}
  tbody tr:nth-child(even){background:#f8fafc}
  td{padding:12px 14px;font-size:13px;color:#334155;vertical-align:middle}
  .td-name{font-weight:500;color:#1e293b}
  .td-c{text-align:center}
  .td-r{text-align:right}
  .td-bold{font-weight:700;color:#001D39}

  /* ── totals ── */
  .totals{display:flex;justify-content:flex-end;margin-bottom:32px}
  .tot-tbl{width:300px}
  .tot-row{display:flex;justify-content:space-between;padding:5px 0;font-size:13px;color:#64748b;border-bottom:1px solid #f1f5f9}
  .tot-row:last-of-type{border:none}
  .tot-amt{font-weight:600;color:#1e293b}
  .tot-divider{border:none;border-top:1.5px solid #cbd5e1;margin:10px 0}
  .tot-final{display:flex;justify-content:space-between;padding:10px 0 0}
  .tot-final .lbl{font-size:16px;font-weight:800;color:#001D39}
  .tot-final .amt{font-size:18px;font-weight:900;color:#001D39}

  /* ── payment ── */
  .pay-box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px 20px;margin-bottom:40px}
  .pay-lbl{font-size:10px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:#94a3b8;margin-bottom:4px}
  .pay-val{font-size:14px;font-weight:600;color:#001D39}

  /* ── footer ── */
  .ftr{border-top:1px solid #e2e8f0;padding-top:22px;text-align:center}
  .ftr-ty{font-size:14px;font-weight:700;color:#001D39;margin-bottom:5px}
  .ftr-txt{font-size:11px;color:#94a3b8;line-height:1.7}

  /* ── status badge ── */
  .badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:10px;font-weight:700;text-transform:capitalize;background:#e0f2fe;color:#0369a1}

  @media print{
    .bar,.spacer{display:none!important}
    body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .page{padding:0;max-width:100%}
    @page{margin:1.5cm;size:A4}
  }
</style>
</head>
<body>

<div class="bar">
  <span class="bar-title">${L.title} ${invoiceNo} — ${name}</span>
  <button class="bar-btn" onclick="window.print()">
    ${L.printBtn}
  </button>
</div>
<div class="spacer"></div>

<div class="page">

  <!-- Header — 3-column grid: logo | INVOICE/FACTURE (centered) | number+date (right) -->
  <div class="hdr">
    <div class="logo">
      <div class="logo-icon">N</div>
      <div>
        <div class="logo-name">NADO</div>
        <div class="logo-sub">Electronics Store</div>
      </div>
    </div>
    <div class="title-center">
      <h1>${L.title}</h1>
    </div>
    <div class="title-right">
      <div class="inv-num">${L.invoiceNum} ${invoiceNo}</div>
      <div class="inv-date">${L.dateLabel} ${dateStr}</div>
    </div>
  </div>

  <!-- Parties -->
  <div class="parties">
    <div class="party">
      <div class="party-lbl">${L.seller}</div>
      <div class="party-name">NADO Electronics</div>
      <div class="party-info">
        Douala, ${L.country}<br>
        contact@nado.cm<br>
        www.nado.cm
      </div>
    </div>
    <div class="party">
      <div class="party-lbl">${L.billTo}</div>
      <div class="party-name">${name}</div>
      <div class="party-info">
        ${street ? street + '<br>' : ''}
        ${region ? region + '<br>' : ''}
        ${L.country}${phone ? '<br>' + phone : ''}${email ? '<br>' + email : ''}
      </div>
    </div>
  </div>

  <!-- Items -->
  <div class="tbl-wrap">
    <table>
      <thead>
        <tr>
          <th>${L.designation}</th>
          <th class="th-c">${L.qty}</th>
          <th class="th-r">${L.unitPrice}</th>
          <th class="th-r">${L.total}</th>
        </tr>
      </thead>
      <tbody>
        ${rows || `<tr><td colspan="4" style="text-align:center;color:#94a3b8;padding:20px">${L.noItems}</td></tr>`}
      </tbody>
    </table>
  </div>

  <!-- Totals -->
  <div class="totals">
    <div class="tot-tbl">
      <div class="tot-row">
        <span>${L.subtotal}</span>
        <span class="tot-amt">${fcfa(order.subtotal)}</span>
      </div>
      <div class="tot-row">
        <span>${L.shipping}</span>
        <span class="tot-amt">${fcfa(order.shipping_cost)}</span>
      </div>
      <div class="tot-row">
        <span>${L.tax}</span>
        <span class="tot-amt">${fcfa(order.tax)}</span>
      </div>
      <hr class="tot-divider">
      <div class="tot-final">
        <span class="lbl">${L.grandTotal}</span>
        <span class="amt">${fcfa(order.total)}</span>
      </div>
    </div>
  </div>

  <!-- Payment -->
  <div class="pay-box">
    <div class="pay-lbl">${L.payment}</div>
    <div class="pay-val">${payment}</div>
  </div>

  <!-- Footer -->
  <div class="ftr">
    <div class="ftr-ty">${L.thankYou}</div>
    <div class="ftr-txt">
      ${L.footer}<br>
      ${L.legalNote}<br>
      ${L.statusLabel} <span class="badge">${order.status}</span>
    </div>
  </div>

</div>
</body>
</html>`
}
