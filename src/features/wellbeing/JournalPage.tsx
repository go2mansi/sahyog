import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { ArrowLeft, Download, KeyRound, Lock, Plus, Trash2, Unlock } from 'lucide-react';
import { awardSahyogPoints, db } from '../../db/db';
import { canAccessIndividualPrivateData, getScopedJournalEntries } from '../../db/accountData';
import type { JournalEntryRecord } from '../../db/types';
import { useApp } from '../../app/AppContext';
import {
  decryptTextWithPassphrase,
  encryptTextWithPassphrase,
  isWebCryptoAvailable,
} from '../../lib/webCrypto';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';
import { EmptyState } from '../../components/EmptyState';

export const JournalPage: React.FC = () => {
  const { role, activeAccountId } = useApp();
  const canAccess = canAccessIndividualPrivateData(role, activeAccountId);
  const entries =
    useLiveQuery(
      () => getScopedJournalEntries(activeAccountId, role),
      [activeAccountId, role]
    ) ?? [];

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [moodTag, setMoodTag] = useState('Reflective');
  const [encryptNew, setEncryptNew] = useState(false);
  const [passphrase, setPassphrase] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Decrypted cache in memory only
  const [unlockedTexts, setUnlockedTexts] = useState<Record<number, string>>({});
  const [unlockInputs, setUnlockInputs] = useState<Record<number, string>>({});

  const cryptoSupported = isWebCryptoAvailable();

  const handleSaveEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!title.trim() || !body.trim()) {
      setErrorMsg('Please enter both a short title and reflection note.');
      return;
    }

    const now = new Date().toISOString();
    let storedBody = body.trim();
    let iv: string | undefined;
    let salt: string | undefined;
    let isEncrypted = false;

    if (encryptNew) {
      if (!cryptoSupported) {
        setErrorMsg('Web Crypto API is unavailable in this browser context.');
        return;
      }
      if (passphrase.trim().length < 4) {
        setErrorMsg('Please enter a passphrase of at least 4 characters to encrypt this entry.');
        return;
      }
      const enc = await encryptTextWithPassphrase(storedBody, passphrase.trim());
      storedBody = enc.ciphertext;
      iv = enc.iv;
      salt = enc.salt;
      isEncrypted = true;
    }

    if (!canAccess) return;

    await db.journalEntries.add({
      accountId: activeAccountId,
      ownerRole: role,
      title: title.trim(),
      body: storedBody,
      moodTag,
      encrypted: isEncrypted,
      iv,
      salt,
      createdAt: now,
      updatedAt: now,
    });

    await awardSahyogPoints('journal', 'Wrote a Private Reflection Journal entry', 15);
    setTitle('');
    setBody('');
    setPassphrase('');
    setStatusMsg(
      isEncrypted
        ? 'Entry encrypted locally with PBKDF2 + AES-GCM (256-bit) and saved in IndexedDB.'
        : 'Entry saved locally in IndexedDB.'
    );
    window.setTimeout(() => setStatusMsg(''), 5000);
  };

  const handleDecryptEntry = async (entry: JournalEntryRecord) => {
    if (!entry.id || !entry.iv || !entry.salt) return;
    const pass = (unlockInputs[entry.id] ?? '').trim();
    if (!pass) return;
    setErrorMsg('');
    try {
      const plaintext = await decryptTextWithPassphrase(entry.body, entry.iv, entry.salt, pass);
      setUnlockedTexts((prev) => ({ ...prev, [entry.id!]: plaintext }));
    } catch {
      setErrorMsg('Could not decrypt entry — please check your passphrase.');
    }
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(entries, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sahyog-private-journal-${format(new Date(), 'yyyy-MM-dd')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!canAccess) {
    return (
      <div className="space-y-4">
        <Link
          to="/wellbeing"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Wellbeing
        </Link>
        <Card tone="sand" className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Lock className="h-4 w-4" />
            {role !== 'patient'
              ? 'Private journals are restricted to Individual accounts'
              : 'Sign in or start anonymously to save private reflections'}
          </div>
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            {role !== 'patient'
              ? 'Volunteers and Organisations can never read or write Individual private journals.'
              : 'Create a free local Individual profile (or continue anonymously) so your private journal stays isolated to your session.'}
          </p>
          {role === 'patient' && (
            <div className="flex flex-wrap gap-2">
              <Link to="/register?role=patient">
                <Button variant="primary">Create Individual / Anonymous Profile</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/wellbeing"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Wellbeing
        </Link>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <SectionHeader
        title="Private Reflection Journal"
        subtitle="Personal notes and goals stored strictly on this device. Never shared with volunteers, organisations, or AI analysis."
      />

      {/* Explicit Encryption Status Disclosure */}
      <Card tone={encryptNew ? 'teal' : 'sand'} className="text-xs leading-relaxed space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-[#12372A] dark:text-[#FAF9F4] flex items-center gap-1.5">
            {encryptNew ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
            {encryptNew
              ? 'Web Crypto PBKDF2 + AES-GCM (256-bit) encryption enabled for new entry'
              : 'Stored locally in this browser. Encryption is not enabled.'}
          </span>
          <Button
            variant={encryptNew ? 'primary' : 'outline'}
            aria-pressed={encryptNew}
            onClick={() => setEncryptNew((v) => !v)}
          >
            {encryptNew ? 'AES-GCM ON' : 'Enable AES-GCM'}
          </Button>
        </div>
        <p className="text-[#4D6159] dark:text-[#C5D8CE]">
          {encryptNew
            ? 'Your passphrase is never stored anywhere. Remember it carefully — forgotten passphrases cannot be recovered.'
            : 'Turn on AES-GCM encryption if you want new journal entries locked with a personal passphrase.'}
        </p>
      </Card>

      {/* New Journal Entry Form */}
      <Card>
        <form onSubmit={(e) => void handleSaveEntry(e)} className="space-y-3.5">
          <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
            Write a reflection
          </h2>

          <div>
            <label htmlFor="journal-title" className="block text-xs font-semibold text-[#26332E] dark:text-[#D5E3DC]">
              Entry title
            </label>
            <input
              id="journal-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Evening walk thoughts or semester goal"
              className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] px-3 text-sm dark:border-[#2C4A3F] dark:bg-[#101F1A]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['Reflective', 'Grateful', 'Calm', 'Stressed', 'Hopeful'].map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={moodTag === tag}
                onClick={() => setMoodTag(tag)}
                className={`min-h-[38px] rounded-xl border px-3 text-xs font-medium cursor-pointer ${
                  moodTag === tag
                    ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                    : 'border-[#E2DDD0] bg-[#FAF9F4] text-[#26332E] dark:border-[#27443A] dark:bg-[#101F1A] dark:text-[#D5E3DC]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="journal-body" className="block text-xs font-semibold text-[#26332E] dark:text-[#D5E3DC]">
              Your private thoughts
            </label>
            <textarea
              id="journal-body"
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write freely without judgement…"
              className="mt-1 w-full rounded-xl border border-[#D5CEBF] bg-[#FAF9F4] p-3 text-sm dark:border-[#2C4A3F] dark:bg-[#101F1A]"
            />
          </div>

          {encryptNew && (
            <div>
              <label htmlFor="journal-pass" className="block text-xs font-semibold text-[#12372A] dark:text-[#8CC9E8]">
                Passphrase for AES-GCM encryption (not stored)
              </label>
              <input
                id="journal-pass"
                type="password"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Enter at least 4 characters"
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#1F5B45] bg-white px-3 text-sm dark:bg-[#101F1A]"
              />
            </div>
          )}

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#7B4B12] dark:text-[#F6D59B]">
              {errorMsg}
            </p>
          )}
          {statusMsg && (
            <p role="status" className="text-xs font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
              {statusMsg}
            </p>
          )}

          <Button type="submit" fullWidth size="lg">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Save private entry (+15 Sahyog Points)
          </Button>
        </form>
      </Card>

      {/* Entries List + Export */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          Saved local entries ({entries.length})
        </h2>
        {entries.length > 0 && (
          <Button variant="outline" onClick={handleExportJson}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Export JSON
          </Button>
        )}
      </div>

      {entries.length === 0 ? (
        <EmptyState
          title="Your private journal is empty"
          description="Write a short note whenever you want a calm place to organize your thoughts."
        />
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => {
            const decrypted = entry.id ? unlockedTexts[entry.id] : undefined;
            return (
              <Card key={entry.id} className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                        {entry.title}
                      </h3>
                      <Badge tone="neutral">{entry.moodTag}</Badge>
                      {entry.encrypted && <Badge tone="teal">AES-GCM Encrypted</Badge>}
                    </div>
                    <p className="text-[11px] text-[#4D6159] dark:text-[#A9C2B6] mt-0.5 tabular-nums">
                      {format(new Date(entry.createdAt), 'dd MMM yyyy, h:mm a')}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete journal entry"
                    onClick={() => entry.id && void db.journalEntries.delete(entry.id)}
                    className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-[#4D6159] hover:bg-[#EFE9DC] dark:hover:bg-[#1E342B] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {!entry.encrypted ? (
                  <p className="text-sm text-[#26332E] dark:text-[#D5E3DC] whitespace-pre-wrap leading-relaxed">
                    {entry.body}
                  </p>
                ) : decrypted !== undefined ? (
                  <div className="rounded-xl bg-[#D9EBDD]/50 p-3 text-sm text-[#12372A] dark:bg-[#1A3B2F] dark:text-[#ECF3EE] whitespace-pre-wrap">
                    {decrypted}
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#FAF9F4] border border-[#E2DDD0] p-3 space-y-2 dark:bg-[#101F1A] dark:border-[#27443A]">
                    <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] flex items-center gap-1.5">
                      <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                      Locked with PBKDF2 + AES-GCM. Enter passphrase to view:
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        value={entry.id ? unlockInputs[entry.id] ?? '' : ''}
                        onChange={(e) =>
                          entry.id &&
                          setUnlockInputs((prev) => ({ ...prev, [entry.id!]: e.target.value }))
                        }
                        placeholder="Passphrase"
                        aria-label="Entry passphrase"
                        className="flex-1 min-h-[40px] rounded-lg border border-[#D5CEBF] bg-white px-3 text-xs dark:border-[#2C4A3F] dark:bg-[#13241E]"
                      />
                      <Button variant="calm" onClick={() => void handleDecryptEntry(entry)}>
                        Decrypt
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
