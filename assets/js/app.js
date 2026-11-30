document.addEventListener("DOMContentLoaded",()=>{
  const monthInput=document.getElementById("monthInput");monthInput.value=monthNow();
  const toastEl=document.getElementById("appToast"),toast=new bootstrap.Toast(toastEl,{delay:2600});
  function notify(message){document.getElementById("toastMessage").textContent=message;toast.show()}
  function refresh(){saveData();renderDashboard()}
  monthInput.addEventListener("change",renderDashboard);

  document.getElementById("transactionForm").addEventListener("submit",e=>{
    e.preventDefault();
    const amount=Number(document.getElementById("amountInput").value);
    if(!Number.isFinite(amount)||amount<=0){notify("Informe um valor maior que zero.");return}
    const month=monthInput.value,type=document.getElementById("typeInput").value;
    const transaction={id:makeId(),type,description:document.getElementById("descriptionInput").value.trim(),category:document.getElementById("categoryInput").value,amount,month,recurring:document.getElementById("recurringInput").checked};
    if(!transaction.description){notify("Informe uma descrição.");return}
    appData.transactions.push(transaction);e.target.reset();refresh();notify("Lançamento adicionado.");
  });
  document.getElementById("benefitForm").addEventListener("submit",e=>{
    e.preventDefault();const amount=Number(document.getElementById("benefitAmountInput").value);
    if(!amount||amount<=0){notify("Informe um valor válido.");return}
    appData.benefits.push({id:makeId(),provider:document.getElementById("providerInput").value,type:document.getElementById("benefitTypeInput").value,amount});
    e.target.reset();refresh();notify("Benefício cadastrado.");
  });
  document.getElementById("accountForm").addEventListener("submit",e=>{
    e.preventDefault();const name=document.getElementById("accountName").value.trim(),value=Number(document.getElementById("accountValue").value);
    if(!name||!Number.isFinite(value)||value<0)return;
    appData.accounts.push({id:makeId(),name,value});e.target.reset();refresh();notify("Conta adicionada.");
  });
  document.getElementById("investmentForm").addEventListener("submit",e=>{
    e.preventDefault();const name=document.getElementById("investmentName").value.trim(),value=Number(document.getElementById("investmentValue").value);
    if(!name||!Number.isFinite(value)||value<0)return;
    appData.investments.push({id:makeId(),name,value});e.target.reset();refresh();notify("Investimento adicionado.");
  });
  document.getElementById("saveFgts").addEventListener("click",()=>{
    const value=Number(document.getElementById("fgtsInput").value);
    if(!Number.isFinite(value)||value<0){notify("Informe um saldo válido.");return}
    appData.fgts=value;refresh();notify("Saldo do FGTS atualizado.");
  });
  document.addEventListener("click",e=>{
    const t=e.target.closest("[data-delete-transaction]");if(t){appData.transactions=appData.transactions.filter(x=>x.id!==t.dataset.deleteTransaction);refresh();notify("Lançamento excluído.");return}
    const b=e.target.closest("[data-delete-benefit]");if(b){appData.benefits=appData.benefits.filter(x=>x.id!==b.dataset.deleteBenefit);refresh();notify("Benefício excluído.");return}
    const a=e.target.closest("[data-delete-account]");if(a){appData.accounts=appData.accounts.filter(x=>x.id!==a.dataset.deleteAccount);refresh();notify("Conta excluída.");return}
    const i=e.target.closest("[data-delete-investment]");if(i){appData.investments=appData.investments.filter(x=>x.id!==i.dataset.deleteInvestment);refresh();notify("Investimento excluído.");return}
  });
  document.getElementById("exportBtn").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(appData,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download=`meu-financeiro-backup-${monthNow()}.json`;a.click();URL.revokeObjectURL(url);notify("Backup exportado.");
  });
  document.getElementById("importFile").addEventListener("change",async e=>{
    const file=e.target.files[0];if(!file)return;
    try{const imported=JSON.parse(await file.text());
      if(imported.version!==2||!Array.isArray(imported.accounts)||!Array.isArray(imported.transactions)||!Array.isArray(imported.investments)||!Array.isArray(imported.benefits))throw new Error("Formato incompatível");
      if(!confirm("Importar este backup substituirá os dados atuais deste navegador. Continuar?")){e.target.value="";return}
      appData=imported;refresh();notify("Backup importado com sucesso.");
    }catch(err){notify("Não foi possível importar. Verifique o arquivo JSON.")}
    e.target.value="";
  });
  document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
  document.querySelectorAll(".sidebar .nav-link").forEach(link=>link.addEventListener("click",()=>document.getElementById("sidebar").classList.remove("open")));
  refresh();
});