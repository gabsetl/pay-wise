/* Dados iniciais vazios: a planilha serviu apenas como referência de estrutura. */
const STORAGE_KEY = "meuFinanceiro.v2";
const seedData = {
  version: 2,
  accounts: [],
  fgts: 0,
  investments: [],
  benefits: [],
  transactions: []
};
function clone(value){return JSON.parse(JSON.stringify(value))}
function loadData(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(!raw)return clone(seedData);
    const parsed=JSON.parse(raw);
    if(!parsed || parsed.version!==2) return clone(seedData);
    return {...clone(seedData),...parsed};
  }catch(error){console.warn("Não foi possível ler os dados locais.",error);return clone(seedData)}
}
let appData=loadData();
function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(appData))}
function makeId(){return "id-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8)}
function money(value){return Number(value||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function monthNow(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`}
function monthName(month){if(!month)return "";const [y,m]=month.split("-").map(Number);return new Date(y,m-1,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}
function sum(items,field="value"){return items.reduce((total,item)=>total+Number(item[field]||0),0)}
