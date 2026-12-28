import React from 'react';
import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import MotionLayer from './MotionLayer.jsx';
import { USE_CASES } from '../data/useCases.js';

function Logo({ textColor }) {
  return <img className={`usecase-logo ${textColor === '#FAFAEF' ? 'logo-invert' : ''}`} src="/hosteller-logo.png" alt="The Hosteller" />;
}

function PreviewArtwork({ item, gradientCSS, colors, textColor, headline, description, cta, photo, motion }) {
  const shared = { background:gradientCSS, color:textColor, '--uc-a':colors[0], '--uc-b':colors[colors.length - 1] };
  const imageStyle = photo ? { backgroundImage:`linear-gradient(180deg,rgba(24,24,24,.06),rgba(24,24,24,.64)),url(${photo})` } : {};
  return <div className={`usecase-art usecase-${item.layout}`} style={shared}>
    <MotionLayer settings={motion} colors={colors} gradientCSS={gradientCSS} />

    {item.layout === 'editorial' && <>
      <div className="editorial-giant" aria-hidden="true">GO</div>
      <div className="uc-topline"><Logo textColor={textColor}/><span>FIELD NOTES / 01</span></div>
      <div className="editorial-bottom"><span className="uc-kicker">{item.eyebrow}</span><h3>{headline}</h3><p>{description}</p><span className="uc-cta">{cta} <ArrowUpRight size={12}/></span></div>
      <span className="editorial-index">01—08</span>
    </>}

    {item.layout === 'radiant' && <>
      <div className="radiant-beam"/>
      <div className="radiant-spark"><Sparkles size={23}/></div>
      <div className="uc-topline"><Logo textColor={textColor}/><span>DESTINATION DROP</span></div>
      <div className="radiant-copy"><span className="uc-kicker">{item.eyebrow}</span><h3>{headline}</h3><p>{description}</p><span className="uc-cta">{cta} <ArrowUpRight size={12}/></span></div>
      <span className="radiant-orbit orbit-one"/><span className="radiant-orbit orbit-two"/>
    </>}

    {item.layout === 'capsule' && <>
      <div className="capsule-halo"/>
      <div className="uc-topline"><Logo textColor={textColor}/><span>THE HOSTELLER / COMMUNITY</span></div>
      <div className="capsule-shell"><span className="uc-kicker">A GOOD REASON TO GO</span><h3>{headline}</h3><p>{description}</p><span className="capsule-cta">{cta} <ArrowUpRight size={13}/></span></div>
      <div className="capsule-bottom">GO TOGETHER. COME BACK DIFFERENT.</div>
    </>}

    {item.layout === 'billboard' && <>
      <div className="billboard-glow"/><div className="billboard-dots"/>
      <div className="billboard-frame"><div className="uc-topline"><Logo textColor="#FAFAEF"/><span>HOSTELLER AFTER HOURS</span></div><span className="uc-kicker">{item.eyebrow}</span><h3>{headline}</h3><p>{description}</p><div className="billboard-bottom"><span>{cta} ↗</span><span>TH / 2026</span></div></div>
    </>}

    {item.layout === 'photo' && <>
      <div className="photo-scene" style={{ ...imageStyle, backgroundColor:colors[0] }}>{!photo && <><span className="scene-sun"/><span className="scene-ridge ridge-one"/><span className="scene-ridge ridge-two"/></>}</div>
      <div className="photo-shade"/>
      <div className="uc-topline"><Logo textColor="#FAFAEF"/><span>STAY / EXPLORE / REPEAT</span></div>
      <div className="photo-copy"><span className="uc-kicker">{item.eyebrow}</span><h3>{headline}</h3><p>{description}</p><span className="photo-cta">{cta} <ArrowUpRight size={12}/></span></div>
      <div className="photo-location"><MapPin size={11}/> YOUR NEXT PLACE, YOUR PEOPLE</div>
    </>}

    {item.layout === 'carousel' && <>
      <div className="uc-topline"><Logo textColor={textColor}/><span>THE LOCAL LOWDOWN / 01</span></div>
      <div className="carousel-title"><span className="uc-kicker">{item.eyebrow}</span><h3>{headline}</h3><p>{description}</p></div>
      <div className="carousel-info-grid">
        <div className="info-block info-primary"><b>01</b><span>STAY LOCAL</span><small>Find a base that feels like yours.</small></div>
        <div className="info-block info-secondary"><b>02</b><span>MEET PEOPLE</span><small>Good stories start together.</small></div>
        <div className="info-block info-tertiary"><b>03</b><span>GO FURTHER</span><small>Take the scenic route.</small></div>
      </div>
      <div className="carousel-footer"><span>{cta}</span><span>01 / 03</span></div>
    </>}

    {item.layout === 'bento' && <div className="bento-board">
      <div className="bento-logo"><Logo textColor={textColor}/><span>BRAND SYSTEM / 01</span></div>
      <div className="bento-main"><span className="uc-kicker">THE HOSTELLER</span><h3>{headline}</h3><p>{description}</p></div>
      <div className="bento-type"><strong>GO<br/>FIND<br/>YOUR<br/>PEOPLE.</strong></div>
      <div className="bento-swatch bento-swatch-a"/><div className="bento-swatch bento-swatch-b"/>
      <div className="bento-note"><span>CAMPAIGN KIT</span><strong>{cta}</strong><ArrowUpRight size={14}/></div>
    </div>}

    {item.layout === 'digital' && <>
      <div className="uc-topline"><Logo textColor={textColor}/><span>STAYS / EXPERIENCES / PEOPLE</span></div>
      <div className="digital-layout"><div className="digital-copy"><span className="uc-kicker">{item.eyebrow}</span><h3>{headline}</h3><p>{description}</p><span className="uc-cta">{cta} <ArrowUpRight size={12}/></span></div>
        <div className="digital-ui"><div className="ui-bar"><i/><i/><i/><span>TH / EXPLORE</span></div><div className="ui-main"><span>YOUR NEXT STAY</span><strong>Somewhere<br/>to belong.</strong><div className="ui-pill">EXPLORE →</div></div><div className="ui-bottom"><span>01 / DESTINATIONS</span><span>02 / PEOPLE</span></div></div>
      </div>
      <div className="digital-foot"><span>MADE FOR THE IN-BETWEEN MOMENTS</span><span>TH / 01</span></div>
    </>}
  </div>;
}

export default function ApplicationUseCases({ gradientCSS, colors, textColor, headline, description, cta, photo, motion }) {
  return <section className="use-cases-section">
    <div className="use-cases-heading"><div><div className="eyebrow">04 / HOSTELLER APPLICATIONS</div><h2>Curated use case library</h2><p>Eight original Hosteller-ready layouts, informed by your reference board and built with the six approved colours.</p></div><span className="use-cases-count">{USE_CASES.length} CURATED LAYOUTS</span></div>
    <div className="use-cases-grid">
      {USE_CASES.map((item,index) => <article className="usecase-card" key={item.id}>
        <div className="usecase-stage"><PreviewArtwork item={item} gradientCSS={gradientCSS} colors={colors} textColor={textColor} headline={headline} description={description} cta={cta} photo={photo} motion={motion}/></div>
        <div className="usecase-meta"><div><span className="usecase-index">{String(index+1).padStart(2,'0')} / {item.format}</span><h3>{item.title}</h3><p>{item.role}</p></div></div>
        <div className="usecase-inspiration"><strong>Visual cue</strong><span>{item.inspiration}</span></div>
      </article>)}
    </div>
  </section>;
}
