"use client";

import type { ProjectDiagramId } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  id: ProjectDiagramId;
}

/**
 * Custom architectural mini-diagrams tailored to each of the 6 pinned projects.
 */
export function ArchitectureDiagram({ id }: ArchitectureDiagramProps) {
  if (id === "upi-mesh") {
    return (
      <div className="glass-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            Cryptographic Mesh Flow
          </span>
          <span className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
            RSA-2048 · AES-256-GCM · Atomic CAS
          </span>
        </div>

        <svg
          viewBox="0 0 640 175"
          role="img"
          aria-label="Offline UPI payment encrypted with RSA-2048 and AES-256-GCM through untrusted gossip mesh to atomic CAS ledger settlement"
          className="h-auto w-full"
        >
          <path
            d="M 124 68 H 516"
            stroke="var(--accent-cyan)"
            strokeWidth="1.8"
            strokeDasharray="6 5"
            fill="none"
          />

          {[
            { x: 14, title: "Payer Sign", sub: "RSA + AES-GCM", accent: "var(--accent-cyan)" },
            { x: 168, title: "Gossip Mesh", sub: "Untrusted Hops", accent: "var(--border-strong)" },
            { x: 322, title: "Integrity Gate", sub: "GCM Tag Check", accent: "var(--accent-violet)" },
            { x: 476, title: "CAS Ledger", sub: "Exactly-Once", accent: "var(--accent-cyan)" },
          ].map((node) => (
            <g key={node.title} transform={`translate(${node.x}, 34)`}>
              <rect
                width="148"
                height="66"
                rx="12"
                fill="var(--bg-elevated)"
                stroke={node.accent}
                strokeWidth="1.5"
              />
              <text
                x="74"
                y="30"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
              >
                {node.title}
              </text>
              <text
                x="74"
                y="49"
                textAnchor="middle"
                fill="var(--ink-muted)"
                fontSize="10"
              >
                {node.sub}
              </text>
            </g>
          ))}

          <rect x="14" y="124" width="610" height="32" rx="8" fill="var(--badge-bg)" />
          <text
            x="319"
            y="144"
            textAnchor="middle"
            fill="var(--badge-ink)"
            fontSize="10.5"
            fontFamily="monospace"
          >
            Atomic Compare-And-Set Idempotency on Ciphertext Hash (Double-Spend Proof)
          </text>
        </svg>
      </div>
    );
  }

  if (id === "outreach-cli") {
    return (
      <div className="glass-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            Pipeline Architecture
          </span>
          <span className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
            Token Auth · Rate-Limit Guard
          </span>
        </div>

        <svg
          viewBox="0 0 640 175"
          role="img"
          aria-label="4-stage CLI pipeline chaining Ocean.io, Prospeo, Eazyreach, verification gate, and Brevo API"
          className="h-auto w-full"
        >
          <path
            d="M 106 66 H 534"
            stroke="var(--accent-cyan)"
            strokeWidth="2"
            strokeDasharray="6 6"
            fill="none"
          />

          {[
            { x: 16, title: "01 Ocean.io", sub: "Prospect Seed" },
            { x: 142, title: "02 Prospeo", sub: "Enrichment" },
            { x: 268, title: "03 Eazyreach", sub: "Pagination" },
            { x: 394, title: "CLI Gate", sub: "Verify Metrics" },
            { x: 520, title: "04 Brevo", sub: "Campaign Send" },
          ].map((node, idx) => (
            <g key={node.title} transform={`translate(${node.x}, 34)`}>
              <rect
                width="106"
                height="64"
                rx="12"
                fill="var(--bg-elevated)"
                stroke={idx === 3 ? "var(--accent-violet)" : "var(--border-strong)"}
                strokeWidth="1.5"
              />
              <text
                x="53"
                y="29"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
              >
                {node.title}
              </text>
              <text
                x="53"
                y="47"
                textAnchor="middle"
                fill="var(--ink-muted)"
                fontSize="10"
              >
                {node.sub}
              </text>
            </g>
          ))}

          <rect x="16" y="122" width="610" height="32" rx="8" fill="var(--badge-bg)" />
          <text
            x="321"
            y="142"
            textAnchor="middle"
            fill="var(--badge-ink)"
            fontSize="10.5"
            fontFamily="monospace"
          >
            Token Auth + Dynamic Pagination + Fail-Safe Rate-Limit Backoff
          </text>
        </svg>
      </div>
    );
  }

  if (id === "stripe-orders") {
    return (
      <div className="glass-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            Checkout &amp; Order Flow
          </span>
          <span className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
            Spring Boot · Stripe Payments · REST
          </span>
        </div>

        <svg
          viewBox="0 0 640 175"
          role="img"
          aria-label="Client order request routed through Spring Boot Orders API to Stripe Payment Gateway and database persistence"
          className="h-auto w-full"
        >
          <path
            d="M 134 66 H 496"
            stroke="var(--accent-violet)"
            strokeWidth="1.8"
            fill="none"
          />

          {[
            { x: 14, title: "Client App", sub: "Order Payload", accent: "var(--border-strong)" },
            { x: 170, title: "Orders API", sub: "Validation & DTO", accent: "var(--accent-cyan)" },
            { x: 326, title: "Stripe SDK", sub: "Payment Intent", accent: "var(--accent-violet)" },
            { x: 482, title: "Order Store", sub: "Status Reconcile", accent: "var(--border-strong)" },
          ].map((node) => (
            <g key={node.title} transform={`translate(${node.x}, 34)`}>
              <rect
                width="142"
                height="64"
                rx="12"
                fill="var(--bg-elevated)"
                stroke={node.accent}
                strokeWidth="1.5"
              />
              <text
                x="71"
                y="29"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
              >
                {node.title}
              </text>
              <text x="71" y="47" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
                {node.sub}
              </text>
            </g>
          ))}

          <rect x="14" y="122" width="610" height="32" rx="8" fill="var(--badge-bg)" />
          <text
            x="319"
            y="142"
            textAnchor="middle"
            fill="var(--badge-ink)"
            fontSize="10.5"
            fontFamily="monospace"
          >
            Server-Verified Payment Intents + Transactional Order State Machine
          </text>
        </svg>
      </div>
    );
  }

  if (id === "microservices") {
    return (
      <div className="glass-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            Cluster Topology
          </span>
          <span className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
            Spring Cloud · Eureka · Resilience4j
          </span>
        </div>

        <svg
          viewBox="0 0 640 190"
          role="img"
          aria-label="Spring Cloud Gateway routing to 6 microservices backed by Eureka, Config Server, common-lib, and PostgreSQL"
          className="h-auto w-full"
        >
          <path
            d="M 122 86 H 170 M 292 86 H 352 M 352 46 V 136 M 352 46 H 380 M 352 91 H 380 M 352 136 H 380 M 510 91 H 540"
            stroke="var(--accent-cyan)"
            strokeWidth="1.5"
            strokeOpacity="0.65"
            fill="none"
          />

          <rect x="14" y="54" width="108" height="64" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <text x="68" y="81" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="monospace">
            API Gateway
          </text>
          <text x="68" y="99" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
            JWT Filter
          </text>

          <rect x="170" y="54" width="122" height="64" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-violet)" strokeWidth="1.5" />
          <text x="231" y="81" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="monospace">
            Eureka + Config
          </text>
          <text x="231" y="99" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
            Service Discovery
          </text>

          {[
            { y: 26, label: "Services 1–2", sub: "Circuit Breaker" },
            { y: 71, label: "Services 3–4", sub: "Fallback Route" },
            { y: 116, label: "Services 5–6", sub: "common-lib" },
          ].map((row) => (
            <g key={row.label} transform={`translate(380, ${row.y})`}>
              <rect width="130" height="38" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="65" y="17" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="monospace">
                {row.label}
              </text>
              <text x="65" y="30" textAnchor="middle" fill="var(--badge-ink)" fontSize="9.5">
                {row.sub}
              </text>
            </g>
          ))}

          <rect x="540" y="54" width="88" height="64" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="584" y="81" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="monospace">
            PostgreSQL
          </text>
          <text x="584" y="99" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
            Per-Service
          </text>

          <rect x="14" y="164" width="614" height="22" rx="6" fill="var(--badge-bg)" />
          <text x="321" y="179" textAnchor="middle" fill="var(--badge-ink)" fontSize="10" fontFamily="monospace">
            common-lib Maven Module → 40% Boilerplate Reduction Across 6 Services
          </text>
        </svg>
      </div>
    );
  }

  if (id === "blog-api") {
    return (
      <div className="glass-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            Caching &amp; Query Pipeline
          </span>
          <span className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
            5.4s → 469ms (N+1) → 209ms (Redis)
          </span>
        </div>

        <svg
          viewBox="0 0 640 175"
          role="img"
          aria-label="Blog API with JWT ownership checks, Redis cache-aside layer at 209ms, and batched PostgreSQL joins"
          className="h-auto w-full"
        >
          <path
            d="M 134 66 H 506"
            stroke="var(--accent-cyan)"
            strokeWidth="1.8"
            fill="none"
          />

          {[
            { x: 14, title: "JWT + RBAC", sub: "Ownership Check", accent: "var(--accent-violet)" },
            { x: 170, title: "Redis Cache", sub: "TTL + Invalidate", accent: "var(--accent-cyan)" },
            { x: 326, title: "Batch Joins", sub: "N+1 Eliminated", accent: "var(--border-strong)" },
            { x: 482, title: "PostgreSQL", sub: "209ms Avg", accent: "var(--border-strong)" },
          ].map((node) => (
            <g key={node.title} transform={`translate(${node.x}, 34)`}>
              <rect
                width="142"
                height="64"
                rx="12"
                fill="var(--bg-elevated)"
                stroke={node.accent}
                strokeWidth="1.5"
              />
              <text
                x="71"
                y="29"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
              >
                {node.title}
              </text>
              <text x="71" y="47" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
                {node.sub}
              </text>
            </g>
          ))}

          <rect x="14" y="122" width="610" height="32" rx="8" fill="var(--badge-bg)" />
          <text
            x="319"
            y="142"
            textAnchor="middle"
            fill="var(--badge-ink)"
            fontSize="10.5"
            fontFamily="monospace"
          >
            90 Benchmarked Requests: ~11.5x Query Speedup + Docker / Render Deploy
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
          Event-Driven Flow
        </span>
        <span className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
          Apache Kafka · @Transactional · Testcontainers
        </span>
      </div>

      <svg
        viewBox="0 0 640 180"
        role="img"
        aria-label="Kafka transaction stream processed atomically with JPA ledger, audit log, and external rewards API"
        className="h-auto w-full"
      >
        <path
          d="M 134 78 H 184 M 334 78 H 390 M 390 44 V 116 M 390 44 H 424 M 390 116 H 424"
          stroke="var(--accent-violet)"
          strokeWidth="1.6"
          strokeOpacity="0.75"
          fill="none"
        />

        <rect x="14" y="46" width="120" height="64" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
        <text x="74" y="73" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="monospace">
          Kafka Stream
        </text>
        <text x="74" y="91" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
          Async Events
        </text>

        <rect x="184" y="42" width="150" height="72" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-violet)" strokeWidth="1.5" />
        <text x="259" y="70" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="monospace">
          Transaction Core
        </text>
        <text x="259" y="88" textAnchor="middle" fill="var(--badge-ink)" fontSize="10" fontFamily="monospace">
          @Transactional
        </text>
        <text x="259" y="103" textAnchor="middle" fill="var(--ink-muted)" fontSize="9.5">
          Balance &amp; Validation
        </text>

        <rect x="424" y="22" width="200" height="44" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="524" y="42" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="monospace">
          Spring Data JPA Ledger
        </text>
        <text x="524" y="56" textAnchor="middle" fill="var(--ink-muted)" fontSize="9.5">
          Tamper-Evident Audit Records
        </text>

        <rect x="424" y="92" width="200" height="44" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="524" y="112" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="600" fontFamily="monospace">
          External Rewards API
        </text>
        <text x="524" y="126" textAnchor="middle" fill="var(--ink-muted)" fontSize="9.5">
          Incentive Sync &amp; Settlement
        </text>

        <rect x="14" y="148" width="610" height="24" rx="6" fill="var(--badge-bg)" />
        <text x="319" y="164" textAnchor="middle" fill="var(--badge-ink)" fontSize="10" fontFamily="monospace">
          Verified via 5 Integration Test Suites (Spring Kafka Test + Testcontainers)
        </text>
      </svg>
    </div>
  );
}
