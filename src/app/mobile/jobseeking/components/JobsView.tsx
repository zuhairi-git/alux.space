'use client';

import { BrandedLoadingRegion } from '@/components/ui/BrandLoader';
import React, { useEffect, useState } from 'react';
import {
  DeviceEmpty,
  DeviceScreen,
  PlatformChip,
  PlatformSearch,
  PlatformSegmented,
  useDevice,
  useDeviceParam,
  useStagedLoad,
} from '../../kit';
import { JOB_FILTERS, JOB_VIEWS, jobs, type JobFilter, type JobView } from '../data';
import { JobCard, JobCardSkeleton } from './parts';
import { useStride } from './store';

const FILTER_KEYS = JOB_FILTERS.map((filter) => filter.key);

export function JobsView() {
  const { os } = useDevice();
  const { matches, saved, applications } = useStride();
  // Which list and which kind of shift are part of the address, so a filtered
  // list can be linked to and survives a switch of platform.
  const [view, setView] = useDeviceParam<JobView>('view', JOB_VIEWS, 'matches');
  const [filter, setFilter] = useDeviceParam<JobFilter>('filter', FILTER_KEYS, 'all');
  const [query, setQuery] = useState('');
  const [attempt, setAttempt] = useState(0);

  const term = query.trim().toLowerCase();
  const applied = new Set(applications.map((a) => a.jobId));

  const results = jobs
    .filter((job) => (view === 'saved' ? saved.includes(job.id) : view === 'applied' ? applied.has(job.id) : true))
    .filter((job) => filter === 'all' || job.type.toLowerCase() === filter)
    .filter(
      (job) =>
        !term ||
        [job.title, job.company, job.location, job.type, ...job.skills].some((text) => text.toLowerCase().includes(term))
    )
    // Jobs still open to apply for come first, best match on top.
    .sort((a, b) => Number(applied.has(a.id)) - Number(applied.has(b.id)) || matches[b.id].total - matches[a.id].total);

  // A real app would fetch here. The wait is staged, and so is the one way it
  // can honestly fail in a prototype: the visitor's device being offline.
  const loadKey = `${view}|${filter}|${term}|${attempt}`;
  const loading = useStagedLoad(loadKey);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(!navigator.onLine);
  }, [loadKey]);

  const narrowed = filter !== 'all' || term !== '';
  const reset = () => {
    setQuery('');
    setFilter('all');
  };

  const viewOptions: { value: JobView; label: string }[] = [
    { value: 'matches', label: 'Matches' },
    { value: 'saved', label: saved.length > 0 ? `Saved · ${saved.length}` : 'Saved' },
    { value: 'applied', label: applications.length > 0 ? `Applied · ${applications.length}` : 'Applied' },
  ];

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-4">
        <PlatformSearch value={query} onChange={setQuery} placeholder={os === 'ios' ? 'Search' : 'Search jobs, skills, employers'} />
        <PlatformSegmented options={viewOptions} value={view} onChange={setView} label="Job list" />

        <div className="d-scroll-x gap-2 py-1.5" role="group" aria-label="Shift type">
          {JOB_FILTERS.map((option) => (
            <PlatformChip key={option.key} selected={filter === option.key} onPress={() => setFilter(option.key)}>
              {option.label}
            </PlatformChip>
          ))}
        </div>

        <section className="flex flex-col gap-3" aria-busy={loading}>
          <h2 className="d-sr">Results</h2>
          {loading ? (
            <BrandedLoadingRegion label="Finding jobs">
              <div className="flex flex-col gap-3">
                <JobCardSkeleton />
                <JobCardSkeleton />
                <JobCardSkeleton />
              </div>
            </BrandedLoadingRegion>
          ) : failed ? (
            <DeviceEmpty
              tone="error"
              icon="wifi-slash"
              title="Couldn’t load jobs"
              body="You appear to be offline. Check your connection and try again."
              action="Try again"
              onAction={() => setAttempt(attempt + 1)}
            />
          ) : results.length > 0 ? (
            <>
              <p className="dt-footnote d-fg2 dt-num" role="status">
                {results.length} {results.length === 1 ? 'job' : 'jobs'}, best match first{view === 'matches' && results.some((job) => applied.has(job.id)) ? '; ones you applied to last' : ''}
              </p>
              {results.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </>
          ) : narrowed ? (
            <DeviceEmpty
              icon="search_off"
              title="No jobs found"
              body={term ? `Nothing matches “${query.trim()}” here. Try another word or clear the filters.` : 'Nothing of that kind in this list. Try another filter.'}
              action="Clear filters"
              onAction={reset}
            />
          ) : view === 'saved' ? (
            <DeviceEmpty
              icon="bookmark"
              title="Nothing saved yet"
              body="Tap the bookmark on a job to keep it here for later."
              action="Browse matches"
              onAction={() => setView('matches')}
            />
          ) : (
            <DeviceEmpty
              icon="send"
              title="No applications yet"
              body="Jobs you apply for appear here with their status."
              action="Browse matches"
              onAction={() => setView('matches')}
            />
          )}
        </section>
      </div>
    </DeviceScreen>
  );
}
