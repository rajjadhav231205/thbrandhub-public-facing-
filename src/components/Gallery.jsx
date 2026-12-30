import React from 'react';
import ApplicationUseCases from './ApplicationUseCases.jsx';

export default function Gallery({ onOpenDirectory }) {
  const colors = ['#FAFAEF', '#FFE700'];
  const gradientCSS = 'linear-gradient(135deg, #FAFAEF 0%, #FFE700 100%)';
  return (
    <section className="view gallery-page">
      <div className="section-heading">
        <div>
          <div className="eyebrow">BRAND GALLERY</div>
          <h1>Applications gallery</h1>
          <p className="section-description">A collection of Hosteller-ready compositions. Explore the gradient directory for matching backgrounds.</p>
        </div>
        <button className="outline-btn" onClick={onOpenDirectory}>Gradient directory ↗</button>
      </div>
      <ApplicationUseCases
        gradientCSS={gradientCSS}
        colors={colors}
        textColor="#181818"
        headline="Find your next stay."
        description="Discover new places. Meet new people. Feel at home, anywhere."
        cta="EXPLORE STAYS"
        photo={null}
      />
    </section>
  );
}
