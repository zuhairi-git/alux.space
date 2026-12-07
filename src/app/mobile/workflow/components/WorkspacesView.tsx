'use client';

import React, { useRef, useState } from 'react';
import {
  DeviceScreen,
  Glyph,
  PlatformButton,
  PlatformList,
  PlatformListRow,
  PlatformSearch,
  PlatformSheet,
  Spark,
  useDevice,
} from '../../kit';
import { workspaces, type TabKey, type Workspace } from '../data';
import { IconTile, StatusBadge, activityTone } from './parts';

const RECENT_DOCS = ['Q4 Sprint Plan', 'Design Tokens v2', 'API Integration Notes'];
const RECENT_ACTIVITY = ['Sara updated Design Tokens', 'James added 3 tasks', 'Copilot generated a sprint summary'];

function WorkspaceDetail({ workspace, onAsk, onClose }: { workspace: Workspace; onAsk: () => void; onClose: () => void }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <IconTile icon={workspace.icon} size={52} />
        <div className="min-w-0 flex-1">
          <p className="dt-callout d-fg2">
            {workspace.members} members · {workspace.docs} docs
          </p>
          <StatusBadge status={workspace.status} />
        </div>
        <div className="text-end">
          <p className="dt-metric">{workspace.activity}%</p>
          <p className="dt-caption d-fg2">activity</p>
        </div>
      </div>
      <Spark data={workspace.data} width={320} height={48} className={`${activityTone(workspace.activity)} w-full`} />

      <PlatformList header="Recent documents">
        {RECENT_DOCS.map((doc) => (
          <PlatformListRow
            key={doc}
            leading={
              <span className="d-fg2 inline-flex">
                <Glyph name="description" size={20} />
              </span>
            }
            title={doc}
          />
        ))}
      </PlatformList>

      <PlatformList header="Activity" footer="Updated 2h ago">
        {RECENT_ACTIVITY.map((item) => (
          <PlatformListRow key={item} title={item} />
        ))}
      </PlatformList>

      <div className="grid grid-cols-3 gap-3">
        <PlatformButton size="lg" onPress={onClose}>
          Open
        </PlatformButton>
        <PlatformButton size="lg" variant="tinted" onPress={onAsk}>
          Ask AI
        </PlatformButton>
        <PlatformButton size="lg" variant="tinted" onPress={onClose}>
          Share
        </PlatformButton>
      </div>
    </div>
  );
}

export function WorkspacesView({ go }: { go: (tab: TabKey) => void }) {
  const { os } = useDevice();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const term = query.trim().toLowerCase();
  const matches = term ? workspaces.filter((w) => w.name.toLowerCase().includes(term)) : workspaces;

  // Keep the last workspace while the sheet slides away.
  const last = useRef<Workspace>(workspaces[0]);
  const current = workspaces.find((w) => w.id === selected);
  if (current) last.current = current;
  const shown = current ?? last.current;

  return (
    <DeviceScreen>
      <div className="flex flex-col gap-5">
        <PlatformSearch value={query} onChange={setQuery} placeholder={os === 'ios' ? 'Search' : 'Search workspaces'} />

        {matches.length > 0 ? (
          <PlatformList header={os === 'ios' ? 'All spaces' : 'All workspaces'}>
            {matches.map((workspace) => (
              <PlatformListRow
                key={workspace.id}
                leading={<IconTile icon={workspace.icon} />}
                title={workspace.name}
                subtitle={`${workspace.members} members · ${workspace.docs} docs`}
                trailing={<StatusBadge status={workspace.status} />}
                onPress={() => setSelected(workspace.id)}
              />
            ))}
          </PlatformList>
        ) : (
          <p className="dt-callout d-fg2 py-8 text-center" role="status">
            No workspaces match “{query.trim()}”.
          </p>
        )}
      </div>

      <PlatformSheet open={current !== undefined} onClose={() => setSelected(null)} title={shown.name}>
        <WorkspaceDetail
          workspace={shown}
          onClose={() => setSelected(null)}
          onAsk={() => {
            setSelected(null);
            go('copilot');
          }}
        />
      </PlatformSheet>
    </DeviceScreen>
  );
}
