import React from 'react';
import {Home,ShieldCheck,Users,ArrowRight} from 'lucide-react';
import {IMAGES} from '../assets/images';
import {InternalLink} from './InternalLink';
export const HomeHero=({onNavigate}:{onNavigate:(path:string)=>void})=><section className="reference-hero" aria-labelledby="hero-title">
<picture><source type="image/avif" srcSet={IMAGES.heroBungalowAvif}/><img className="hero-photo" src={IMAGES.heroBungalow} alt="Visualisasi reka bentuk rumah ARZ Jati Trading" width="1672" height="941" fetchPriority="high"/></picture>
<div className="hero-shade"/>
<div className="hero-copy"><p className="hero-kicker">BINA RUMAH ATAS TANAH SENDIRI</p><h1 id="hero-title">Bina Impian.<br/>Cipta Keyakinan.</h1><p className="hero-description">Kontraktor bina rumah di Kelantan.<br className="desktop-break"/> Pertanyaan projek Kelantan &amp; Terengganu.</p><div className="hero-actions"><a href="#bincang" className="action-light">Bincang Projek Anda <ArrowRight size={20}/></a><InternalLink className="action-glass" href="/projek" onNavigate={onNavigate}>Lihat Projek</InternalLink></div></div>
<div className="hero-pillars"><div><Home/><span>Kediaman<br/>Lebih Selesa</span></div><div><ShieldCheck/><span>Mutu Kerja<br/>Dipercayai</span></div><div><Users/><span>Ruang Untuk<br/>Masa Depan</span></div></div><span className="hero-image-note">Visualisasi reka bentuk</span>
</section>;
