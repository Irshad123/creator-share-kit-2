import { useEffect, useMemo, useState } from 'react';
import Dashboard from './components/Dashboard';
import PreviewCard from './components/PreviewCard';
import ShareButtons from './components/ShareButtons';
import ShareKit from './components/ShareKit';
import storyCover from './assets/storyCover';

const story = {
  title: 'Shoorveer',
  listeners: '2.5M listeners',
  thumbnail: storyCover,
};

const episodes = [
  {
    id: 'ep-1',
    label: 'Episode 1 · The Door Opens',
    url: 'https://pocketfm.com/episode/2fe5d8e47841a389fe876d055cbf6ed1d8bc912a',
  },
  {
    id: 'ep-2',
    label: 'Episode 2 · Hidden Vows',
    url: 'https://pocketfm.com/episode/8b9ba023f8c60dcd7367854866ada712826b7dee',
  },
  {
    id: 'ep-3',
    label: 'Episode 3 · Last Night\'s Secret',
    url: 'https://pocketfm.com/episode/8dfcc571792d57dd2a8a86b6e979cadf61549c3c',
  },
];

const defaultHook = 'Us raat usne darwaza khola… aur sab badal gaya.';
const defaultCaption = 'A gripping romantic thriller you won’t be able to stop listening to.';
const hashtags = '#PocketFM #AudioSeries #HindiStories #LoveStory #Thriller #BingeWorthy';
const whatsappHashtags = '#PocketFM #HindiStories #BingeWorthy';

function App() {
  const [selectedEpisodeId, setSelectedEpisodeId] = useState(episodes[0].id);
  const [hook, setHook] = useState(defaultHook);
  const [caption, setCaption] = useState(defaultCaption);
  const [copied, setCopied] = useState(false);

  const selectedEpisode = useMemo(
    () => episodes.find((episode) => episode.id === selectedEpisodeId) ?? episodes[0],
    [selectedEpisodeId],
  );

  const formattedMessage = `${hook}\n\n${caption}\n\n${hashtags}\n\nListen now:\n${selectedEpisode.url}`;
  const whatsappMessage = `${hook}\n\n${caption}\n\nListen now:\n${selectedEpisode.url}\n\n${whatsappHashtags}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(selectedEpisode.url)}`;

  useEffect(() => {
    if (!copied) {
      return undefined;
    }

    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
    } catch (error) {
      console.error('Copy failed', error);
    }
  };

  const scrollToShareKit = () => {
    document.getElementById('share-kit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <Dashboard story={story} onPromote={scrollToShareKit} />

        <div id="share-kit" className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <ShareKit
              episodes={episodes}
              selectedEpisodeId={selectedEpisodeId}
              onEpisodeChange={setSelectedEpisodeId}
              hook={hook}
              caption={caption}
              hashtags={hashtags}
              onHookChange={setHook}
              onCaptionChange={setCaption}
              thumbnail={story.thumbnail}
            />
            <ShareButtons
              onCopy={handleCopy}
              whatsappHref={whatsappHref}
              facebookHref={facebookHref}
              copied={copied}
            />
          </div>

          <div className="space-y-6">
            <PreviewCard
              thumbnail={story.thumbnail}
              hook={hook}
              caption={caption}
              hashtags={hashtags}
              link={selectedEpisode.url}
            />
            <div className="rounded-[2rem] border border-stone-200 bg-white p-4 text-sm leading-6 text-stone-500 shadow-soft">
              {/* WhatsApp preview thumbnails depend on Open Graph metadata of the shared URL.
                  Pocket FM links may not always render thumbnails correctly. */}
              <p>
                Thumbnail previews inside WhatsApp depend on Pocket FM&apos;s Open Graph metadata, so the
                in-app image render can vary even when the shared message is correct.
              </p>
            </div>
          </div>
        </div>
      </div>

      {copied ? (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white shadow-lg">
          Copied!
        </div>
      ) : null}
    </main>
  );
}

export default App;
