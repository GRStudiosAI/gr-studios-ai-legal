import {Link,useLocation} from 'react-router-dom';
import {useEffect,useState} from 'react';
import {Menu,X,ChevronDown} from 'lucide-react';
import Logo from './Logo';
const policies=[['Privacy','/privacy'],['Terms','/terms'],['Copyright / DMCA','/dmca'],['Refunds','/refund'],['Acceptable use','/aup'],['GR Music terms','/music/terms'],['GR Music privacy','/music/privacy'],['GR Music refunds','/music/refund'],['GR Music data deletion','/music/data-deletion'],['GR Music policy requirements','/music/policy-requirements']];
export default function Navbar(){
 const [open,setOpen]=useState(false);const {pathname}=useLocation();
 useEffect(()=>{setOpen(false);document.querySelectorAll<HTMLDetailsElement>('header details[open]').forEach(x=>x.open=false)},[pathname]);
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);document.querySelectorAll<HTMLDetailsElement>('header details[open]').forEach(x=>x.open=false)}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[]);
 useEffect(()=>{const closeOutside=(event:PointerEvent)=>{document.querySelectorAll<HTMLDetailsElement>('header details[open]').forEach(details=>{if(!details.contains(event.target as Node))details.open=false});const header=document.querySelector('header');if(header&&!header.contains(event.target as Node))setOpen(false)};document.addEventListener('pointerdown',closeOutside);return()=>document.removeEventListener('pointerdown',closeOutside)},[]);
 const cls='block px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400';
 const group=(label:string,items:string[][])=><details name="legal-header-dropdown" className="relative"><summary className="list-none cursor-pointer flex items-center gap-1 px-3 py-2 text-sm text-slate-200 rounded-lg hover:bg-white/10">{label}<ChevronDown size={14}/></summary><div className="lg:absolute lg:top-full lg:left-0 lg:w-60 mt-2 p-2 bg-slate-950 border border-white/15 rounded-xl shadow-xl">{items.map(([name,url])=>url.startsWith('https:')?<a key={url} href={url} className={cls}>{name}</a>:<Link key={url} to={url} onClick={()=>setOpen(false)} className={cls}>{name}</Link>)}</div></details>;
 return <header className="fixed inset-x-0 top-0 z-[100] bg-slate-950/95 border-b border-white/10 backdrop-blur-md"><div className="max-w-7xl mx-auto px-4 flex min-h-16 items-center justify-between gap-3">
 <Link to="/" aria-label="GR Legal home"><Logo/></Link><button type="button" className="lg:hidden p-3 text-white" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="legal-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 <nav id="legal-navigation" aria-label="Legal site navigation" className={`${open?'flex':'hidden'} lg:flex absolute top-16 inset-x-0 lg:static flex-col lg:flex-row lg:items-center gap-1 bg-slate-950 p-4 lg:p-0 max-h-[calc(100dvh-4rem)] overflow-y-auto lg:overflow-visible`}>
 <Link to="/" className={cls}>Home</Link><Link to="/about" className={cls}>About</Link>{group('Policies',policies)}<Link to="/support" className={cls}>Support</Link><Link to="/contact" className={cls}>Contact</Link>

 </nav></div></header>;
}
