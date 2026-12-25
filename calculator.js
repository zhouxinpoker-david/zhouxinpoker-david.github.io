// Work in fen so that both the difference and the break-even point are exact.
function compare([base, extra, usual, offer, cost, staff]) {
  const [p, q, c, s] = [usual, offer, cost, staff].map(n=>Math.round(n * 100));
  const margin = q-c, gap = base*(p-q) + s;
  const difference = extra*margin - gap;
  const target = gap<=0 ? 0 : margin<=0 ? null : Math.ceil(gap/margin);
  return {difference, target, margin, gap};
}
if (typeof module !== 'undefined') module.exports = compare;
if (typeof document !== 'undefined') {
  const form = document.querySelector('#calculator');
  const zh = document.documentElement.lang.startsWith('zh');
  const inputs = [...form.querySelectorAll('input')];
  const currency = n=>'¥'+(Math.abs(n)/100).toLocaleString(zh?'zh-CN':'en-US',{maximumFractionDigits:2});
  const output = form.querySelector('output');
  function refresh() {
    if (!form.checkValidity()){
      output.textContent=zh?'请填入有效金额和整数杯数。':'Enter valid amounts and whole numbers of cups.';
      return;
    }
    const values=inputs.map(input=>input.valueAsNumber);
    const {difference:d,target:t,margin}=compare(values);
    const headline=d===0?(zh?'与平日持平':'No change'):(zh?(d>0?'多赚 ':'少赚 '):(d>0?'Better off by ':'Worse off by '))+currency(d);
    const info=t===null?(zh?'每杯留下的钱不足以补回差额。':'Selling more at this margin cannot close the gap.'):
      margin<0?(zh?'每多卖一杯，亏损增加 '+currency(margin)+'。':'Each extra sale costs another '+currency(margin)+'.'):
      t===0?(zh?'原有销量下已不低于平日收益。':'Baseline sales already cover the change.'):
      (zh?'至少多卖 '+t+' 杯，才不比平日少赚。':'It takes at least '+t+' extra cups to match an ordinary day.');
    const verdict=document.createElement('strong');
    verdict.textContent=headline;
    output.replaceChildren(verdict,document.createTextNode(info));
  }
  form.addEventListener('input',refresh);
  // A native reset restores the inputs and clears <output> after the event.
  form.addEventListener('reset',()=>setTimeout(refresh,0));
  form.addEventListener('submit',e=>e.preventDefault());
  refresh();
}
