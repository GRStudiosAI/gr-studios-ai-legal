import {splitPolicyText} from '../content/policyText';
import {Link} from 'react-router-dom';
import terms from '../content/music-terms.txt?raw';
import privacy from '../content/music-privacy.txt?raw';
import refund from '../content/music-refund.txt?raw';
const content={terms,privacy,refund};
const titles={terms:'Terms of Service',privacy:'Privacy Policy',refund:'Refund Policy'};
export default function MusicPolicy({kind}:{kind:keyof typeof content}){
 const blocks=splitPolicyText(content[kind]);
 return <article className="max-w-3xl mx-auto px-5 py-10 md:py-16 text-slate-300 space-y-7"><header><p className="text-cyan-300">GR Studios AI · GR Music</p><h1 className="text-3xl font-bold text-white mt-2">{titles[kind]}</h1><p className="text-sm mt-2">Effective November 3, 2026</p></header><nav aria-label="Music policies" className="flex flex-wrap gap-4 text-cyan-300"><Link to="/music/terms">Terms</Link><Link to="/music/privacy">Privacy</Link><Link to="/music/refund">Refunds</Link><Link to="/music/data-deletion">Account deletion</Link></nav>{kind==='refund'&&<Link className="inline-flex rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950" to="/music/refund-request">Request a refund</Link>}{blocks.slice(1).map((block,index)=>{const [heading,...body]=block.split('\n');return <section key={index} className="space-y-2"><h2 className="text-xl font-semibold text-white">{heading}</h2><p className="whitespace-pre-line leading-relaxed">{body.join('\n')}</p></section>})}<p>Business contact: <a className="text-cyan-300 underline" href="mailto:support@grstudios.shop">support@grstudios.shop</a></p></article>
}
