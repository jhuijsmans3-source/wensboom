'use client';

import Link from 'next/link';
import { useEffect, useState, type CSSProperties } from 'react';
import { en, nl, partners, type Location } from './content';
import { getProgress, type validateConfig } from './progress';

const stepArt = ['bauble', 'toys', 'wrapped', 'gifts'];

// Coordinates on the tree illustration, in percentages of the image.
const treeSparkles = [
  [47, 12], [43, 23], [58, 23], [40, 33], [57, 35], [66, 40],
  [34, 46], [48, 52], [66, 54], [29, 59], [56, 63], [71, 65],
  [32, 72], [41, 75], [77, 76], [23, 83], [46, 86], [68, 84],
];

const transparentLogos: Record<string, string> = {
  'fontys.jpg': 'fontys.webp',
  'klokhuis.png': 'klokhuis.webp',
  'wijeindhoven.jpg': 'wijeindhoven.webp',
};

function PartnerLogo({ file, name }: { file: string; name: string }) {
  const transparent = transparentLogos[file];
  return <picture data-logo={file}>
    {transparent && <source srcSet={'/brand/transparent/' + transparent} type="image/webp" />}
    <img src={'/brand/' + file} alt={name} />
  </picture>;
}

export default function Story({ location, config }: {
  location: Location;
  config: ReturnType<typeof validateConfig>;
}) {
  const [english, setEnglish] = useState(false);
  const copy = english ? en : nl;
  const locale = english ? 'en-GB' : 'nl-NL';
  useEffect(() => {
    document.documentElement.lang = english ? 'en' : 'nl';
    return () => { document.documentElement.lang = 'nl'; };
  }, [english]);

  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: 'full', timeZone: 'UTC',
  }).format(new Date(config.deadline + 'T12:00:00Z'));
  const number = new Intl.NumberFormat(locale);
  const { receivedGifts, totalWishes, filledWishes = null, inProgressWishes = null } = config;
  const celebration = location === 'fontys' && totalWishes !== null && totalWishes > 0
    && inProgressWishes === totalWishes
    ? { total: totalWishes, label: number.format(totalWishes) }
    : null;
  const celebrationCopy = copy.celebration;
  const wishCount = inProgressWishes ?? filledWishes;
  const count = wishCount ?? receivedGifts;
  const progress = getProgress(count, totalWishes);
  const giftProgress = getProgress(receivedGifts, totalWishes);
  const complete = inProgressWishes === null ? progress.complete : giftProgress.complete;
  const remaining = wishCount !== null && totalWishes !== null ? totalWishes - wishCount : 0;
  const meterCopy = inProgressWishes !== null
    ? { known: copy.wishesInProgress, pendingTotal: copy.wishesInProgressTotalPending }
    : filledWishes === null
    ? { known: copy.received, pendingTotal: copy.totalPending }
    : { known: copy.wishesFilled, pendingTotal: copy.wishesFilledTotalPending };
  const meterText = count === null ? copy.pending :
    totalWishes === null ? meterCopy.pendingTotal.replace('{count}', number.format(count)) :
    meterCopy.known.replace('{count}', number.format(count)).replace('{total}', number.format(totalWishes));

  const [lead, ...localPartners] = partners[location];
  const [recipientQuestion, , unableToBringGift] = copy.faq;
  const questions = celebration ? [recipientQuestion, unableToBringGift] : copy.faq;
  return <div className="story" data-location={location} data-complete={complete}
    data-celebration={celebration ? true : undefined}>
    <header className="hero">
      <div className="chimney-overlay" aria-hidden="true">
        <div className="chimney-art">
          <div className="chimney-smoke"><i /><i /><i /><i /></div>
        </div>
      </div>
      <nav className="site-nav" aria-label={copy.choose}>
        <Link className="brand" data-logo={lead[0]} href="/" aria-label={copy.choose}>
          <PartnerLogo file={lead[0]} name={lead[1]} />
          {location === 'fontys' && <span>Paramedisch</span>}
        </Link>
        {location === 'fontys' && <div className="languages" role="group" aria-label={copy.language}>
          <button type="button" lang="nl" aria-pressed={!english} onClick={() => setEnglish(false)}>NL</button>
          <button type="button" lang="en" aria-pressed={english} onClick={() => setEnglish(true)}>EN</button>
        </div>}
      </nav>
      <div className="hero-scene" aria-hidden="true" style={{
        '--tree-light': (progress.percent ?? (count ? 15 : 0)) / 100,
      } as CSSProperties}>
        <div className="hero-tree">
          <i className="tree-star" />
          <i className="tree-lights" />
          <div className="tree-sparks">
            {treeSparkles.map(([x, y], index) => <i
              key={x + ':' + y}
              style={{
                left: x + '%',
                top: y + '%',
                animationDelay: -(index * .79) + 's',
                animationDuration: (2.8 + (index % 5) * .47) + 's',
              }}
            />)}
          </div>
          {celebration && <div className="celebration-dust" />}
          {(celebration || (receivedGifts !== null && receivedGifts > 0)) && <div className="tree-gifts">
            <i className="gift-stack first" />
            {(celebration || (giftProgress.percent ?? 0) >= 40) && <i className="gift-stack second" />}
            {(celebration || (giftProgress.percent ?? 0) >= 75) && <i className="gift-stack third" />}
          </div>}
        </div>
        <div className="hero-props" />
      </div>
      <div className="snow" aria-hidden="true" />
      <div className="hero-copy">
        <div className="title">
          <h1>De Wensboom <span>{config.edition}</span></h1>
          <p>{copy.edition[location]}</p>
        </div>
        <div className="hero-message">
          {celebration ? <h2 className="celebration-headline">
            {celebrationCopy.headlineStart} <strong>{celebration.label}</strong>{' '}
            <span>{celebrationCopy.headlineEnd}</span>
          </h2> : <h2>{copy.slogan}</h2>}
          <p className="invitation">{celebration
            ? celebrationCopy.invitation.replace('{total}', celebration.label)
            : copy.invitation[location]}</p>
          {location === 'fontys' && <p className="tree-location">
            <span>{copy.fontysTreeLocation.label}</span>
            <strong>R13 · {copy.fontysTreeLocation.floor}</strong>
          </p>}
          <a className="button" href="#meedoen">{celebration ? celebrationCopy.cta : copy.cta}</a>
        </div>
      </div>
    </header>

    <main>
      <section className="meter-wrap" aria-labelledby="meter-title">
        <div className="meter">
          <div className="meter-art" aria-hidden="true" />
          <div className="meter-copy">
            <h2 id="meter-title">{copy.meter}</h2>
            <p className="meter-subtitle">{copy.meterSubtitle}</p>
            {celebration ? <div className="celebration-meter">
              <div>
                <h3 id="claimed-wishes">{celebrationCopy.wishes}</h3>
                <p id="meter-count"><strong>{celebration.label}/{celebration.label} – 100%</strong></p>
                <progress aria-labelledby="claimed-wishes" aria-describedby="meter-count"
                  value={celebration.total} max={celebration.total} />
              </div>
              <div>
                <h3 id="dropped-off-gifts">{celebrationCopy.gifts}</h3>
                {receivedGifts === null ? <p id="gift-count">{celebrationCopy.giftsPending}</p> : <>
                  <p id="gift-count"><strong>{number.format(receivedGifts)}/{celebration.label}</strong></p>
                  {giftProgress.percent !== null && <progress aria-labelledby="dropped-off-gifts"
                    aria-describedby="gift-count" value={giftProgress.percent} max={100} />}
                  {giftProgress.extra > 0 && <p>{copy.surplus.replace('{extra}', number.format(giftProgress.extra))}</p>}
                </>}
              </div>
            </div> : <>
              {progress.percent !== null && <progress aria-labelledby="meter-title"
                aria-describedby={remaining > 0 ? 'meter-count meter-remaining' : 'meter-count'}
                value={progress.percent} max={100} />}
              <p id="meter-count">{meterText}</p>
              {remaining > 0 && <p id="meter-remaining"><strong>{remaining === 1
                ? copy.oneWishRemaining
                : copy.wishesRemaining.replace('{count}', number.format(remaining))}
              </strong></p>}
              {progress.extra > 0 && <p>{copy.surplus.replace('{extra}', number.format(progress.extra))}</p>}
              {complete && <p className="thanks">{copy.thanks}</p>}
              <p className="status">{copy.status[config.status]}</p>
            </>}
          </div>
        </div>
      </section>

      {celebration ? <section className="celebration-note" id="meedoen" tabIndex={-1}>
        <h2>{celebrationCopy.closing.replaceAll('{total}', celebration.label)}</h2>
        <p>{celebrationCopy.thanks}</p>
        <p className="celebration-reminder">{celebrationCopy.reminder.replace('{date}', date)}</p>
      </section> : <section className="participate" id="meedoen" tabIndex={-1}>
        <h2>{copy.cta}</h2>
        <p className="intro">{copy.intro}</p>
        <ol className="steps">
          {copy.steps.map(([title, description], index) => <li key={stepArt[index]}>
            <div className="step-visual" aria-hidden="true">
              <span className="step-number">{index + 1}</span>
              <div className={'step-art ' + stepArt[index]} />
            </div>
            <h3>{title}</h3>
            <p>{description.replace('{date}', date)}</p>
          </li>)}
        </ol>
      </section>}

      <section className="faq">
        <h2>{copy.questions}</h2>
        {questions.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </section>
    </main>

    <footer>
      <h2>{copy.closing}</h2>
      <p>{copy.partners}</p>
      <ul className="partners">
        {[lead, ...localPartners].map(([file, name]) => <li key={file}>
          <PartnerLogo file={file} name={name} />
          {name === 'Fontys' && <span>Paramedisch</span>}
        </li>)}
      </ul>
      {location === 'fontys' && <small className="copyright">© JHed</small>}
    </footer>
  </div>;
}
