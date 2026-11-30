let flowChart=null,categoryChart=null;
const chartColors=["#003087","#0070E0","#00A8EA","#5B9FE8","#6CC7E8","#7B8FB8","#B6D8F2"] ;
function monthTransactions(month){return appData.transactions.filter(t=>t.month===month || (t.recurring && t.month<month))}
function renderDashboard(){
  const month=document.getElementById("monthInput").value;
  const tx=monthTransactions(month),incomes=tx.filter(t=>t.type==="income"),expenses=tx.filter(t=>t.type==="expense");
  const income=sum(incomes,"amount"),expense=sum(expenses,"amount"),cash=sum(appData.accounts,"value");
  const benefits=sum(appData.benefits,"amount"),investments=sum(appData.investments,"value");
  const projected=cash+income-expense;
  const netWorth=projected+investments+Number(appData.fgts||0)+benefits;
  document.getElementById("monthLabel").textContent=monthName(month);
  document.getElementById("projectedBalance").textContent=money(projected);
  document.getElementById("incomeTotal").textContent=money(income);
  document.getElementById("expenseTotal").textContent=money(expense);
  document.getElementById("cashBalance").textContent=money(cash);
  document.getElementById("netWorth").textContent=money(netWorth);
  document.getElementById("benefitTotal").textContent=money(benefits);
  renderTransactions(tx);renderBenefits();renderAccounts();renderCharts(income,expense,expenses);
}
function renderTransactions(tx){
  const tbody=document.getElementById("transactionList"),empty=document.getElementById("emptyTransactions");
  tbody.innerHTML="";
  const ordered=[...tx].sort((a,b)=>a.type.localeCompare(b.type)||a.description.localeCompare(b.description));
  document.getElementById("transactionCount").textContent=`${ordered.length} lançamento(s)`;
  empty.classList.toggle("d-none",ordered.length>0);
  ordered.forEach(t=>{
    const tr=document.createElement("tr");
    const recurring=t.recurring?'<span class="transaction-sub"> • recorrente</span>':"";
    tr.innerHTML=`<td><div class="transaction-name">${escapeHtml(t.description)}</div><div class="transaction-sub">${t.type==="income"?"Receita":"Despesa"}${recurring}</div></td><td>${escapeHtml(t.category||"Outros")}</td><td class="${t.type==="income"?"amount-income":"amount-expense"}">${t.type==="income"?"+":"−"} ${money(t.amount)}</td><td class="text-end"><button class="delete-btn" title="Excluir lançamento" aria-label="Excluir lançamento" data-delete-transaction="${t.id}">×</button></td>`;
    tbody.appendChild(tr);
  });
}
function renderBenefits(){
  const target=document.getElementById("benefitList");target.innerHTML="";
  if(!appData.benefits.length){target.innerHTML='<div class="empty-state">Nenhum benefício cadastrado ainda.</div>';return}
  appData.benefits.forEach(b=>{
    const item=document.createElement("div");item.className="benefit-item";
    item.innerHTML=`<div class="benefit-left"><div class="benefit-symbol">${escapeHtml(b.type)}</div><div><div class="benefit-name">${escapeHtml(b.provider)} · ${escapeHtml(b.type)}</div><div class="benefit-meta">Valor mensal</div></div></div><div class="d-flex align-items-center gap-2"><span class="benefit-value">${money(b.amount)}</span><button class="delete-btn" data-delete-benefit="${b.id}" aria-label="Excluir benefício">×</button></div>`;
    target.appendChild(item);
  });
}
function renderAccounts(){
  renderAssetList("accountList",appData.accounts,"account");renderAssetList("investmentList",appData.investments,"investment");
  document.getElementById("accountsTotal").textContent=money(sum(appData.accounts,"value"));
  document.getElementById("investmentsTotal").textContent=money(sum(appData.investments,"value"));
  document.getElementById("fgtsValue").textContent=money(appData.fgts);
  document.getElementById("fgtsInput").value=Number(appData.fgts||0).toFixed(2);
}
function renderAssetList(id,items,type){
  const target=document.getElementById(id);target.innerHTML="";
  if(!items.length){target.innerHTML='<div class="empty-state">Nenhum item cadastrado.</div>';return}
  items.forEach(item=>{
    const row=document.createElement("div");row.className="account-item mb-2";
    row.innerHTML=`<div class="account-left"><div class="benefit-symbol">${type==="account"?"$":"↗"}</div><div><div class="account-name">${escapeHtml(item.name)}</div><div class="account-meta">${type==="account"?"Saldo em conta":"Investimento"}</div></div></div><div class="d-flex align-items-center gap-2"><span class="account-value">${money(item.value)}</span><button class="delete-btn" data-delete-${type}="${item.id}" aria-label="Excluir item">×</button></div>`;
    target.appendChild(row);
  });
}
function renderCharts(income,expense,expenses){
  if(typeof Chart==="undefined")return;
  const flowCtx=document.getElementById("flowChart");
  if(flowChart)flowChart.destroy();
  flowChart=new Chart(flowCtx,{type:"bar",data:{labels:["Receitas","Despesas"],datasets:[{data:[income,expense],backgroundColor:["#0070E0","#9CCBFA"],borderRadius:8,maxBarThickness:55}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>money(c.raw)}}},scales:{x:{grid:{display:false},ticks:{font:{family:"DM Sans",size:10}}},y:{beginAtZero:true,grid:{color:"#eaf1f8"},ticks:{font:{family:"DM Sans",size:9},callback:v=>"R$ "+v.toLocaleString("pt-BR")}}}}});
  const grouped={};expenses.forEach(e=>grouped[e.category||"Outros"]=(grouped[e.category||"Outros"]||0)+Number(e.amount));
  const labels=Object.keys(grouped),values=Object.values(grouped);
  if(categoryChart)categoryChart.destroy();
  categoryChart=new Chart(document.getElementById("categoryChart"),{type:"doughnut",data:{labels,datasets:[{data:values,backgroundColor:chartColors,borderWidth:3,borderColor:"#fff",hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,cutout:"70%",plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>`${c.label}: ${money(c.raw)}`}}}}});
  document.getElementById("categoryLegend").innerHTML=labels.map((label,i)=>`<span class="legend-item"><i class="legend-dot" style="background:${chartColors[i%chartColors.length]}"></i>${escapeHtml(label)}</span>`).join("") || '<span class="legend-item">Sem despesas cadastradas</span>';
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
