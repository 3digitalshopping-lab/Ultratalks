import { useEffect } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import { VideoPanel } from '../types/editorial';
import { EditorialImage } from './Media';

interface VideoModalProps {
  video: VideoPanel | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${video.number}: ${video.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-[#062B33]/80 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-3xl bg-[#062B33] text-white rounded-xl border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1EB5B8]">
              {video.number}
            </div>
            <h3
              className="text-base sm:text-lg font-semibold text-white truncate mt-0.5"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-white/75 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          {video.youtubeEmbedId ? (
            <div className="aspect-video bg-black">
              <iframe
                title={video.title}
                src={`https://www.youtube.com/embed/${video.youtubeEmbedId}`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative aspect-video bg-[#083D47]">
              <EditorialImage
                src={video.coverImage}
                alt={`${video.number} — ${video.title}`}
                kicker={video.number}
                title={video.title}
                aspectClassName="aspect-video"
                tone="petrol"
              />
              <div className="absolute inset-0 bg-[#062B33]/55 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-[#1EB5B8]/20 border border-[#1EB5B8] flex items-center justify-center mb-3">
                  <Play className="w-6 h-6 text-[#1EB5B8] ml-0.5" />
                </div>
                <p className="text-sm font-medium text-white max-w-md">
                  Gravação pronta para incorporação do YouTube
                </p>
                <p className="text-xs text-white/70 mt-1 max-w-md">
                  Adicione o link oficial do episódio em <code className="font-mono text-[#1EB5B8]">src/data/videos.ts</code> para reproduzir diretamente neste player.
                </p>
              </div>
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-5">
            <p className="text-sm text-white/80 leading-relaxed">{video.description}</p>

            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1EB5B8] mb-2.5">
                Participantes
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {video.guests.map((guest) => (
                  <div
                    key={guest.name}
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3"
                  >
                    <div className="text-sm font-semibold text-white">{guest.name}</div>
                    <div className="text-xs text-white/70 mt-0.5">{guest.role}</div>
                  </div>
                ))}
              </div>
            </div>

            {video.youtubeUrl && (
              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#1EB5B8] text-[#062B33] text-xs font-semibold hover:bg-[#2BB5B8] transition-colors"
              >
                <span>Assistir no YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
