'use client';

import { useState } from 'react';
import { Btn } from './ui';

/** Shown once. After that only their hashes exist. */
export function RecoveryCodes({ codes }: { codes: string[] }) {
  const [copied, setCopied] = useState(false);
  const text = codes.join('\n');

  return (
    <div>
      <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 rounded-2xl bg-mist p-5 font-mono text-lg min-[26rem]:grid-cols-2">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-3">
        <Btn look="soft" small onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true))}>
          {copied ? 'Copied' : 'Copy the codes'}
        </Btn>
        <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(`Dalamin dashboard recovery codes\nEach one works once.\n\n${text}\n`)}`} download="dalamin-recovery-codes.txt" className="inline-flex min-h-10 items-center rounded-full px-4 font-semibold ring-1 ring-ink/20 ring-inset hover:bg-ink hover:text-white">
          Save as a file
        </a>
      </div>
    </div>
  );
}
