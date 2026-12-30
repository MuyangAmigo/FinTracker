"use client";

import { usePreferences } from "./preferences";

export type FinancePage = "dashboard" | "ledger" | "assets" | "accounts";

const dashboardBars = [
  [58, 36],
  [64, 42],
  [52, 34],
  [74, 48],
  [66, 38],
  [82, 46],
  [60, 40],
  [70, 44],
  [78, 52],
  [62, 36],
  [68, 42],
  [76, 48],
] as const;

export function BootLoading() {
  const { t } = usePreferences();
  return (
    <main className="boot-loading" role="status" aria-live="polite">
      <div className="boot-loading-card">
        <div className="boot-loading-mark" aria-hidden="true">
          <span className="loading-spinner loading-spinner-lg" />
        </div>
        <div className="boot-loading-brand" aria-hidden="true">
          FinTracker
          <small>{t.brand.tagline}</small>
        </div>
        <p className="boot-loading-text">{t.boot.opening}</p>
        <div className="boot-loading-track" aria-hidden="true">
          <span className="boot-loading-bar" />
        </div>
      </div>
    </main>
  );
}

export function LoadingBanner({
  title,
  detail,
  compact = false,
}: {
  title: string;
  detail?: string;
  compact?: boolean;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`loading-banner${compact ? " is-compact" : ""}`}
    >
      <div className="loading-banner-body">
        <span className="loading-spinner" aria-hidden="true" />
        <div className="loading-banner-copy">
          <span className="loading-banner-title">{title}</span>
          {detail && <span className="loading-banner-detail">{detail}</span>}
        </div>
      </div>
      <div className="loading-banner-track" aria-hidden="true">
        <span className="loading-banner-bar" />
      </div>
    </div>
  );
}

function SkeletonBlock({
  className = "",
  width,
  height,
}: {
  className?: string;
  width?: string;
  height?: string;
}) {
  return (
    <span
      className={`skeleton-block${className ? ` ${className}` : ""}`}
      style={{ width, height }}
    />
  );
}

function MetricSkeletonRow({ count = 4 }: { count?: number }) {
  return (
    <div className="metrics skeleton-metrics">
      {Array.from({ length: count }, (_, index) => (
        <div className="metric skeleton-metric" key={index}>
          <SkeletonBlock width="42%" height="var(--text-sm)" />
          <SkeletonBlock
            className="skeleton-metric-value"
            width="68%"
            height="var(--text-3xl)"
          />
          <SkeletonBlock width="84%" height="var(--text-xs)" />
        </div>
      ))}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="annual-dashboard">
      <div className="annual-section">
        <div className="section-heading">
          <SkeletonBlock width="var(--space-16)" height="var(--text-xl)" />
          <div className="skeleton-control-group">
            <SkeletonBlock
              width="56px"
              height="var(--control-height)"
              className="skeleton-pill"
            />
            <SkeletonBlock
              width="96px"
              height="var(--control-height)"
              className="skeleton-pill"
            />
            <SkeletonBlock
              width="56px"
              height="var(--control-height)"
              className="skeleton-pill"
            />
          </div>
        </div>
        <div className="overview-hero">
          <div className="panel hero-chart skeleton-panel">
            <div className="panel-title">
              <div className="skeleton-stack">
                <SkeletonBlock width="128px" height="var(--text-lg)" />
                <SkeletonBlock width="240px" height="var(--text-sm)" />
              </div>
              <div className="skeleton-legend">
                <SkeletonBlock width="var(--space-12)" height="var(--text-sm)" />
                <SkeletonBlock width="var(--space-12)" height="var(--text-sm)" />
              </div>
            </div>
            <div className="skeleton-chart">
              <div className="skeleton-chart-axis">
                <SkeletonBlock width="52px" height="var(--text-xs)" />
                <SkeletonBlock width="44px" height="var(--text-xs)" />
                <SkeletonBlock width="var(--space-8)" height="var(--text-xs)" />
              </div>
              <div className="skeleton-chart-plot">
                {dashboardBars.map(([income, expense], index) => (
                  <div className="skeleton-chart-column" key={index}>
                    <div className="skeleton-chart-bars">
                      <span
                        className="skeleton-block skeleton-bar"
                        style={{ height: `${income}%` }}
                      />
                      <span
                        className="skeleton-block skeleton-bar skeleton-bar-secondary"
                        style={{ height: `${expense}%` }}
                      />
                    </div>
                    <SkeletonBlock width="var(--space-6)" height="var(--text-xs)" />
                  </div>
                ))}
              </div>
            </div>
            <div className="skeleton-disclosure">
              <SkeletonBlock width="96px" height="var(--text-base)" />
            </div>
          </div>
          <div className="annual-figures skeleton-panel">
            <SkeletonBlock width="80px" height="var(--text-md)" />
            <SkeletonBlock
              className="skeleton-gap-sm"
              width="144px"
              height="var(--text-xs)"
            />
            <MetricSkeletonRow count={4} />
          </div>
        </div>
      </div>
      <div className="annual-section">
        <div className="section-heading">
          <SkeletonBlock width="56px" height="var(--text-xl)" />
          <SkeletonBlock width="168px" height="var(--text-sm)" />
        </div>
        <div className="asset-overview">
          <div className="asset-summary">
            <div className="skeleton-stack skeleton-grow">
              <SkeletonBlock width="56px" height="var(--text-sm)" />
              <SkeletonBlock width="184px" height="var(--text-4xl)" />
              <SkeletonBlock width="90%" height="var(--text-xs)" />
              <SkeletonBlock width="70%" height="var(--text-xs)" />
            </div>
          </div>
          <div className="panel asset-distribution skeleton-panel">
            <div className="panel-title">
              <div className="skeleton-stack">
                <SkeletonBlock width="88px" height="var(--text-lg)" />
                <SkeletonBlock width="136px" height="var(--text-sm)" />
              </div>
            </div>
            <div className="composition">
              <div className="skeleton-donut">
                <div className="skeleton-donut-hole">
                  <SkeletonBlock width="44px" height="var(--text-xs)" />
                  <SkeletonBlock width="36px" height="var(--text-2xl)" />
                </div>
              </div>
              <div className="composition-list skeleton-composition-list">
                {[72, 64, 56, 48].map((width, index) => (
                  <div key={index}>
                    <SkeletonBlock width={`${width}%`} height="var(--text-base)" />
                    <SkeletonBlock width="80px" height="var(--text-base)" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LedgerSkeleton() {
  return (
    <>
      <div className="ledger-summary">
        <div className="section-heading">
          <div className="skeleton-stack">
            <SkeletonBlock width="88px" height="var(--text-xl)" />
            <SkeletonBlock width="168px" height="var(--text-xs)" />
          </div>
          <div className="skeleton-control-group">
            <SkeletonBlock
              width="56px"
              height="var(--control-height)"
              className="skeleton-pill"
            />
            <SkeletonBlock
              width="96px"
              height="var(--control-height)"
              className="skeleton-pill"
            />
            <SkeletonBlock
              width="56px"
              height="var(--control-height)"
              className="skeleton-pill"
            />
          </div>
        </div>
        <MetricSkeletonRow count={4} />
      </div>
      <div className="monthly-workspace">
        <div className="section-heading">
          <div className="skeleton-stack">
            <SkeletonBlock width="88px" height="var(--text-xl)" />
            <SkeletonBlock width="192px" height="var(--text-xs)" />
          </div>
          <SkeletonBlock
            width="160px"
            height="var(--control-height)"
            className="skeleton-pill"
          />
        </div>
        <div className="monthly-board skeleton-board">
          {[0, 1, 2].map((column) => (
            <div className="month-column" key={column}>
              <div className="month-column-heading">
                <SkeletonBlock width="var(--space-16)" height="var(--text-md)" />
                <SkeletonBlock
                  width="var(--space-8)"
                  height="var(--space-6)"
                  className="skeleton-pill"
                />
              </div>
              <div className="month-column-items">
                {[0, 1].map((card) => (
                  <div className="month-card skeleton-card" key={card}>
                    <SkeletonBlock width="72px" height="var(--text-md)" />
                    <div className="month-values">
                      {[0, 1, 2, 3].map((field) => (
                        <div className="skeleton-stack-tight" key={field}>
                          <SkeletonBlock width="36px" height="var(--text-xs)" />
                          <SkeletonBlock width="76%" height="var(--text-md)" />
                        </div>
                      ))}
                    </div>
                    <div className="skeleton-chip-row">
                      <SkeletonBlock
                        width="var(--space-16)"
                        height="var(--space-6)"
                        className="skeleton-pill"
                      />
                      <SkeletonBlock
                        width="var(--space-16)"
                        height="var(--space-6)"
                        className="skeleton-pill"
                      />
                    </div>
                    <div className="skeleton-card-actions">
                      <SkeletonBlock
                        width="46%"
                        height="var(--space-8)"
                        className="skeleton-pill"
                      />
                      <SkeletonBlock
                        width="46%"
                        height="var(--space-8)"
                        className="skeleton-pill"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AssetsSkeleton() {
  return (
    <div className="asset-bands">
      <div className="asset-summary asset-band skeleton-panel">
        <div className="skeleton-stack">
          <SkeletonBlock width="136px" height="var(--text-sm)" />
          <SkeletonBlock width="192px" height="var(--text-4xl)" />
          <SkeletonBlock width="256px" height="var(--text-xs)" />
        </div>
        <div className="asset-period-actions">
          <SkeletonBlock
            width="192px"
            height="var(--control-height)"
            className="skeleton-pill"
          />
          <SkeletonBlock
            width="136px"
            height="var(--control-height)"
            className="skeleton-pill"
          />
        </div>
      </div>
      <div className="panel asset-band skeleton-panel">
        <div className="panel-title">
          <div className="skeleton-stack">
            <SkeletonBlock width="96px" height="var(--text-lg)" />
            <SkeletonBlock width="176px" height="var(--text-xs)" />
          </div>
        </div>
        <div className="skeleton-table">
          <div className="skeleton-table-head">
            <SkeletonBlock width="72px" height="var(--text-xs)" />
            <SkeletonBlock width="44px" height="var(--text-xs)" />
            <SkeletonBlock width="44px" height="var(--text-xs)" />
            <SkeletonBlock width="var(--space-16)" height="var(--text-xs)" />
            <SkeletonBlock width="var(--space-16)" height="var(--text-xs)" />
          </div>
          {[76, 62, 84, 68, 74].map((width, index) => (
            <div className="skeleton-table-row" key={index}>
              <SkeletonBlock width={`${width}%`} height="var(--text-base)" />
              <SkeletonBlock width="52px" height="var(--text-base)" />
              <SkeletonBlock
                width="44px"
                height="var(--space-6)"
                className="skeleton-pill"
              />
              <SkeletonBlock width="84px" height="var(--text-base)" />
              <SkeletonBlock width="76px" height="var(--text-base)" />
            </div>
          ))}
        </div>
      </div>
      <div className="panel history-panel skeleton-panel">
        <div className="panel-title">
          <div className="skeleton-stack">
            <SkeletonBlock width="88px" height="var(--text-lg)" />
            <SkeletonBlock width="208px" height="var(--text-xs)" />
          </div>
        </div>
        <div className="skeleton-table">
          {[68, 78, 60, 72].map((width, index) => (
            <div className="skeleton-table-row" key={index}>
              <SkeletonBlock width="76px" height="var(--text-base)" />
              <SkeletonBlock width={`${width}%`} height="var(--text-base)" />
              <SkeletonBlock
                width="44px"
                height="var(--space-6)"
                className="skeleton-pill"
              />
              <SkeletonBlock width="84px" height="var(--text-base)" />
              <SkeletonBlock width="96px" height="var(--text-base)" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AccountsSkeleton() {
  return (
    <div className="account-layout">
      <div className="accounts-main">
        <div className="panel skeleton-panel">
          <div className="panel-title">
            <div className="skeleton-stack">
              <SkeletonBlock width="120px" height="var(--text-lg)" />
              <SkeletonBlock width="192px" height="var(--text-xs)" />
            </div>
            <SkeletonBlock width="60px" height="var(--text-base)" />
          </div>
          <div className="account-list">
            {[70, 56, 82, 64].map((width, index) => (
              <div className="skeleton-account-row" key={index}>
                <div className="account-identity">
                  <SkeletonBlock
                    width="var(--icon-xl)"
                    height="var(--icon-xl)"
                    className="skeleton-circle"
                  />
                  <div className="skeleton-stack-tight skeleton-grow">
                    <SkeletonBlock width={`${width}%`} height="var(--text-md)" />
                    <SkeletonBlock width="108px" height="var(--text-xs)" />
                  </div>
                </div>
                <div className="skeleton-chip-row">
                  <SkeletonBlock
                    width="var(--space-12)"
                    height="var(--space-6)"
                    className="skeleton-pill"
                  />
                  <SkeletonBlock
                    width="60px"
                    height="var(--space-6)"
                    className="skeleton-pill"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="panel history-panel skeleton-panel">
          <div className="panel-title">
            <div className="skeleton-stack">
              <SkeletonBlock width="88px" height="var(--text-lg)" />
              <SkeletonBlock width="184px" height="var(--text-xs)" />
            </div>
            <SkeletonBlock width="56px" height="var(--text-base)" />
          </div>
          <div className="skeleton-sources">
            {[58, 44, 66].map((width, index) => (
              <div className="skeleton-source-row" key={index}>
                <SkeletonBlock
                  width="var(--icon-md)"
                  height="var(--icon-md)"
                  className="skeleton-circle"
                />
                <SkeletonBlock width={`${width}%`} height="var(--text-md)" />
                <SkeletonBlock
                  width="var(--space-12)"
                  height="var(--space-6)"
                  className="skeleton-pill"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="account-actions skeleton-panel">
        <div className="skeleton-actions-copy">
          <SkeletonBlock width="80px" height="var(--text-lg)" />
          <SkeletonBlock
            className="skeleton-gap-sm"
            width="94%"
            height="var(--text-sm)"
          />
          <SkeletonBlock
            className="skeleton-gap-xs"
            width="76%"
            height="var(--text-sm)"
          />
        </div>
        <SkeletonBlock
          className="skeleton-action-button skeleton-pill"
          width="100%"
          height="var(--control-height)"
        />
        <SkeletonBlock
          className="skeleton-action-button-secondary skeleton-pill"
          width="100%"
          height="var(--control-height)"
        />
        <div className="account-guidance">
          <SkeletonBlock width="108px" height="var(--text-base)" />
          <SkeletonBlock
            className="skeleton-gap-sm"
            width="96%"
            height="var(--text-xs)"
          />
          <SkeletonBlock
            className="skeleton-gap-xs"
            width="80%"
            height="var(--text-xs)"
          />
        </div>
      </div>
    </div>
  );
}

export function WorkspaceSkeleton({ page }: { page: FinancePage }) {
  return (
    <div className="workspace-skeleton" aria-hidden="true" data-loading-skeleton={page}>
      {page === "dashboard" && <DashboardSkeleton />}
      {page === "ledger" && <LedgerSkeleton />}
      {page === "assets" && <AssetsSkeleton />}
      {page === "accounts" && <AccountsSkeleton />}
    </div>
  );
}
