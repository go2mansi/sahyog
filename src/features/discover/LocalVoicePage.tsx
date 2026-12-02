import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, Square, Volume2 } from 'lucide-react';
import { LOCAL_VOICE_TRACKS, type LocalVoiceTrack } from '../../data/innovationData';
import { awardSahyogPoints } from '../../db/db';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';

export const LocalVoicePage: React.FC = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState('');

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopPlayback = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingId(null);
  };

  const handlePlay = async (track: LocalVoiceTrack) => {
    if (playingId === track.id) {
      stopPlayback();
      return;
    }
    stopPlayback();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(track.nativeScript);
        utterance.lang = track.speechLang;
        utterance.rate = 0.92;
        utterance.onend = () => setPlayingId(null);
        utterance.onerror = () => setPlayingId(null);
        setPlayingId(track.id);
        setAudioNotice(
          'Playing via device offline text-to-speech synthesis. In production, professionally studio-recorded native voiceovers would replace synthetic speech.'
        );
        window.speechSynthesis.speak(utterance);
        await awardSahyogPoints('learn', `Listened to ${track.languageLabel} Local Voice awareness`, 10);
        return;
      } catch {
        // fallback notice below
      }
    }

    setAudioNotice(
      'Offline text-to-speech is not available in this browser — please read the full local-language transcript below.'
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/discover"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Discover
        </Link>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <SectionHeader
        title="Local Voice Awareness"
        subtitle="Audio-first awareness scripts in Hindi, Garhwali, and Kumaoni with full text alternatives. Sound never plays automatically."
      />

      {audioNotice && (
        <Card tone="glacier" className="text-xs text-[#12372A] dark:text-[#DCEFF7] leading-relaxed">
          {audioNotice}
        </Card>
      )}

      <div className="space-y-3.5">
        {LOCAL_VOICE_TRACKS.map((track) => {
          const isPlaying = playingId === track.id;
          return (
            <Card key={track.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
                  <Badge tone="teal">{track.languageLabel}</Badge>
                  <span className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">{track.duration}</span>
                </div>
                <Badge tone={track.languageLabel === 'Hindi' ? 'sand' : 'amber'}>
                  {track.reviewStatus}
                </Badge>
              </div>

              <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                {track.title}
              </h2>

              <div className="rounded-xl bg-[#FAF9F4] border border-[#E2DDD0] p-3.5 space-y-2 text-sm dark:bg-[#101F1A] dark:border-[#27443A]">
                <p className="font-medium text-[#12372A] dark:text-[#FAF9F4] leading-relaxed">
                  {track.nativeScript}
                </p>
                <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] leading-relaxed border-t border-[#E7E2D6] pt-2 dark:border-[#213B32]">
                  <strong>English meaning:</strong> {track.englishMeaning}
                </p>
              </div>

              <Button
                variant={isPlaying ? 'saffron' : 'calm'}
                aria-pressed={isPlaying}
                onClick={() => void handlePlay(track)}
              >
                {isPlaying ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isPlaying ? 'Stop voice playback' : `Listen offline (${track.languageLabel})`}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card tone="sand" className="text-xs text-[#4D6159] dark:text-[#C5D8CE] leading-relaxed">
        <strong>Language review honesty:</strong> Garhwali and Kumaoni scripts shown here are community-respectful hackathon drafts that require native-speaker voice recording and subject-matter review before statewide deployment.
      </Card>
    </div>
  );
};
