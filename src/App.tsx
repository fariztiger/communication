import {useRef,useState} from 'react'
import {History, MessageSquareText, Shuffle, Plus, Minus, ChevronDown, Languages, AudioLines, Sparkles, Terminal, LockKeyhole, Trash2, X, ArrowRight, BookOpen, RotateCcw} from 'lucide-react'
import {Guide,Test,CopyButton} from './Guide'
import {blank,examples,build,languages,tones,type Input} from './prompts'

function Logo(){return <svg viewBox="0 0 44 42" className="logo" aria-hidden="true"><path d="M18 2C8 2 1 8 1 17c0 5 2 9 6 12l-2 8 10-5c12 2 21-5 21-15C36 8 28 2 18 2Z" fill="#ff6027"/><path d="M28 12C19 12 12 18 12 26s7 14 16 14l6-1 9 3-3-7q4-4 4-9c0-8-7-14-16-14Z" fill="#ff6027"/><path d="M14 26c5 0 8-3 9-9 1 6 4 9 9 9-5 1-8 4-9 10-1-6-4-9-9-10Z" fill="white"/><path d="M9 13h9M9 18h6" stroke="white" strokeWidth="2.5" strokeLinecap="round"/></svg>}
function Plane(){return <svg aria-hidden="true" className="plane" viewBox="0 0 205 124" stroke="#302c28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"><path strokeDasharray="4 5" d="M9 87c9 30 73 33 66 5-5-19-40 7-11 19 21 9 40-13 48-37"/><path fill="#ff6937" d="M75 45l98-28-39 78-18-24-18 11 2-22z"/><path fill="#fffaf2" d="M75 45l98-28-73 43zM173 17l-67 47 28 31z"/><path d="M98 82l8-18M64 32l-9-7m20 1-3-12m-17 30-11-1M169 79q8 0 9-11 1 11 8 11-7 1-8 10-1-9-9-10Z"/><path stroke="#ff6027" d="M100 20V9m-5 5h10m75 24 8-6m-5 14h9"/></svg>}
const tabs=['Pembina prompt','Panduan sistem','Uji hasil']
export default function App(){
 const [page,setPage]=useState(0), [data,setData]=useState<Input>(blank),[extra,expand]=useState(false),[prompt,output]=useState(''),[history,save]=useState<Input[]>([])
 const dialog=useRef<HTMLDialogElement>(null), area=useRef<HTMLTextAreaElement>(null), result=useRef<HTMLDivElement>(null), next=useRef(0)
 function go(i:number){setPage(i); window.scrollTo(0,0)}
 function update(part:Partial<Input>){setData({...data,...part});output('')}
 function load(message:string){update({...blank,message});expand(false);if(page)go(0);setTimeout(()=>area.current?.focus({preventScroll:true}),50)}
 function generate(){if(!data.message.trim()){area.current?.focus();return} output(build(data));save([data,...history.filter(x=>build(x)!==build(data))].slice(0,20));if(window.innerWidth<800)setTimeout(()=>result.current?.scrollIntoView({behavior:'smooth',block:'start'}),60);else result.current?.focus({preventScroll:true})}
 return <><header><div className="shell top"><button className="brand" onClick={()=>go(0)}><Logo/>Faham</button><nav>{tabs.map((t,i)=><button key={t} aria-current={i===page?'page':undefined} onClick={()=>go(i)}>{t}</button>)}</nav><button className="history" onClick={()=>dialog.current?.showModal()}><History/>Sejarah</button></div></header>
 <main className="shell"><div hidden={page!==0}>
 <div className="hero"><div><h1>Tulis macam biasa.<br/><em>Biar AI faham.</em></h1><p>Tukar BM, Manglish atau dialek jadi prompt AI yang jelas.</p></div><img src="/kl.png" alt="Lakaran Kuala Lumpur dengan gelembung percakapan lah!"/></div>
 <div className="workspace"><section className="panel"><div className="row"><h2><MessageSquareText/>Mesej anda</h2><button className="link" onClick={()=>load(examples[next.current++%examples.length])}><Shuffle/>Cuba contoh</button></div>
 <div className="field"><textarea ref={area} maxLength={5000} aria-label="Mesej anda" value={data.message} onChange={e=>update({message:e.target.value})} placeholder="Tulis je macam biasa, campur bahasa pun boleh..."/><div className="counter">{data.message&&<button onClick={()=>update({message:''})} aria-label="Kosongkan mesej"><Trash2/></button>}{data.message.length} / 5000</div></div>
 <button className="context" aria-expanded={extra} onClick={()=>expand(!extra)}>{extra?<Minus/>:<Plus/>} Tambah konteks <span>{data.context.trim()?'· Ada konteks':'(pilihan)'}</span></button>{extra&&<textarea className="extra" aria-label="Konteks" placeholder="Untuk siapa? Format apa? Apa yang AI tak boleh ubah?" value={data.context} onChange={e=>update({context:e.target.value})}/>}
 <div className="options">{(['language','tone'] as const).map((key,i)=><label key={key}>{i?'Nada':'Bahasa jawapan'}<span>{i?<AudioLines/>:<Languages/>}<select value={data[key]} onChange={e=>update({[key]:e.target.value})}>{Object.keys(i?tones:languages).map(o=><option key={o}>{o}</option>)}</select><ChevronDown/></span></label>)}</div>
 <button className="primary" onClick={generate}><Sparkles/>Bina prompt</button></section>
 <div className="bridge"><ArrowRight/></div>
 <section className="panel right" ref={result} tabIndex={-1}><div className="row"><h2><Terminal/>Prompt AI</h2><span className={'badge '+(prompt?'ready':'')}>{prompt?'Siap':'Belum dijana'}</span></div>
 {prompt?<pre className="output">{prompt}</pre>:<div className="empty"><Plane/><h3>Prompt anda akan muncul di sini</h3><p>Tulis mesej anda dan klik “Bina prompt”<br/>untuk mula.</p></div>}
 <CopyButton className="primary" text={prompt} label="Salin prompt"/></section></div>
 <div className="privacy"><LockKeyhole/>Mesej anda diproses dalam pelayar ini sahaja.</div>
 <div className="bottom"><button className="link" onClick={()=>go(1)}><BookOpen/>Cara guna Faham <ArrowRight/></button></div>
 </div><div hidden={page!==1}><Guide load={load}/></div><div hidden={page!==2}><Test load={load}/></div></main>
 <dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><div className="modal"><div className="row"><h2><History/>Sejarah prompt</h2><button aria-label="Tutup" onClick={()=>dialog.current?.close()}><X/></button></div><p>Sehingga 20 prompt terakhir. Sejarah hilang bila halaman dimuat semula.</p>{history.length? <>{history.map((item,i)=><button key={i} className="entry" onClick={()=>{setData(item);expand(!!item.context);output(build(item));go(0);dialog.current?.close()}}><span>{item.message}</span><RotateCcw/></button>)}<button className="link mt-5" onClick={()=>save([])}><Trash2/>Padam sejarah</button></>:<b>Belum ada prompt.</b>}</div></dialog></>
}
