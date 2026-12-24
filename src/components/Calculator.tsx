import {useState} from 'react';
import {BASE} from '../content';
const n=(v:number)=>v.toLocaleString('en-US',{maximumFractionDigits:1});
export default function Calculator(){
  const [value,setValue]=useState(2500),[leads,setLeads]=useState(30),[rate,setRate]=useState(15);
  const customers=leads*rate/100, month=value*customers;
  const fields=[
    {label:'What’s a new customer worth to you?',v:value,set:setValue,min:250,max:20000,step:250,show:`R${n(value)}${value===20000?'+':''}`},
    {label:'How many qualified leads a month?',v:leads,set:setLeads,min:5,max:100,step:1,show:n(leads)},
    {label:'What share of those do you close?',v:rate,set:setRate,min:1,max:50,step:1,show:`${rate}%`}];
  return <section id="calculator">
    <h2>How much revenue are missed leads costing you?</h2>
    <div className="calc">
      <div>{fields.map(f=><label key={f.label}><span>{f.label}<b>{f.show}</b></span>
        <input type="range" min={f.min} max={f.max} step={f.step} value={f.v} aria-valuetext={f.show} onChange={e=>f.set(Number(e.target.value))}/></label>)}</div>
      <div><output aria-live="polite">R{n(month*12)}<small>/year</small></output>
        <p><b>R{n(month)}</b>/mo · <b>{n(customers)}</b> new customers/mo</p>
        <p className="muted">This is arithmetic on your inputs (customer value × leads × close rate), not a revenue guarantee.</p>
        <a href={`${BASE}/contact`}>Talk through your numbers</a></div>
    </div>
  </section>;
}
