"use client";

import Image from "next/image";
import { ArrowRight, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { certificateCategories, portfolioData, siteCopy, type CertificateCategory } from "@/data/portfolio";
import { CopyTextButton } from "../ui/CopyTextButton";
import { DocumentDialog } from "../ui/DocumentDialog";
import { FilterTabs } from "../ui/PageFilters";

interface CertificateVersion {
  label?: string;
  file: string;
  width?: number;
  height?: number;
}

interface Certificate {
  title: string;
  category: CertificateCategory;
  issuer: string;
  programType?: string;
  verificationUrl?: string;
  certificateId?: string;
  verificationSteps?: string;
  verification?: "record" | "lookup";
  dateLabel?: string;
  status: string;
  certificateFile: string | null;
  certificateWidth?: number;
  certificateHeight?: number;
  thumbnail?: { file: string; width: number; height: number };
  versions?: CertificateVersion[];
  showViewButton: boolean;
  showDownloadButton: boolean;
}

const certificates: Certificate[] = portfolioData.achievements;
const tabs = [
  { key: "", label: siteCopy.allCertificates } as const,
  ...certificateCategories.map((category) => ({ key: category, label: category })),
];

function getVersions(cert: Certificate): CertificateVersion[] {
  if (cert.versions?.length) return cert.versions;
  if (!cert.certificateFile) return [];
  return [{ file: cert.certificateFile, width: cert.certificateWidth, height: cert.certificateHeight }];
}

function CertificateThumbnail({ image }: { image?: CertificateVersion }) {
  return (
    <div aria-hidden="true" className="grid h-[90px] w-[110px] place-items-center rounded border border-border bg-surface p-2">
      {image?.width && image.height ? (
        <Image src={image.file} alt="" width={image.width} height={image.height} sizes="110px" className="max-h-[72px] w-auto object-contain" />
      ) : (
        <div className="grid h-full w-full place-content-center justify-items-center gap-1.5 rounded border border-border bg-hover">
          <span className="h-px w-10 bg-accent" />
          <span className="h-px w-7 bg-border" />
          <span className="font-mono text-[9px] tracking-wide text-muted-foreground uppercase">{siteCopy.certificate}</span>
        </div>
      )}
    </div>
  );
}

function CertificateIdLine({ certificateId, title, verificationSteps }: Pick<Certificate, "certificateId" | "title" | "verificationSteps">) {
  if (!certificateId) return null;

  return (
    <>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 font-mono text-xs text-muted-foreground">
        <span>{siteCopy.certificateIdLabel} <span className="select-all wrap-anywhere text-foreground">{certificateId}</span></span>
        <CopyTextButton text={certificateId} label={siteCopy.copyId} ariaLabel={siteCopy.copyCertificateId(title)} />
      </p>
      {verificationSteps && <p className="text-xs leading-relaxed text-muted-foreground">{verificationSteps}</p>}
    </>
  );
}

function CertificateViewer({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) {
  const [variant, setVariant] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const versions = getVersions(certificate);
  const version = versions[variant];
  if (!version) return null;
  const isPdf = version.file.toLowerCase().endsWith(".pdf");

  return (
    <DocumentDialog
      title={certificate.title}
      closeLabel={siteCopy.closeCertificateViewer(certificate.title)}
      onClose={onClose}
    >
      <div className="grid items-start gap-4 p-3 sm:p-5 md:grid-cols-[minmax(0,1fr)_minmax(11rem,0.36fr)]">
        <div className={`min-w-0 rounded border border-border bg-hover p-2 ${zoomed ? "block max-h-[65dvh] overflow-auto overscroll-contain" : "grid place-items-center overflow-hidden"}`}>
          {isPdf ? (
            <iframe
              src={`${version.file}#toolbar=0`}
              title={certificate.title}
              className="h-[48dvh] w-full rounded-sm border border-border bg-background md:h-[64dvh]"
              tabIndex={-1}
            />
          ) : (
            <Image
              src={version.file}
              alt={certificate.title}
              width={version.width ?? 2048}
              height={version.height ?? 1583}
              sizes="(min-width: 768px) 65vw, 100vw"
              className={zoomed ? "h-auto w-[200%] max-w-none cursor-zoom-out" : "h-auto max-h-[65dvh] w-full cursor-zoom-in object-contain"}
              draggable={false}
              onClick={() => setZoomed((value) => !value)}
            />
          )}
        </div>
        <section>
          <h3 className="text-lg font-bold">{siteCopy.documentActions}</h3>
          <div className="flex flex-wrap gap-x-4">
            {!isPdf && (
              <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)} className="action-primary">
                {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
                {zoomed ? siteCopy.zoomOut : siteCopy.zoomIn}
              </button>
            )}
            {certificate.showDownloadButton && (
              <a href={version.file} download className="action-primary">
                {siteCopy.downloadOriginal} <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
          <CertificateIdLine {...certificate} />
          {certificate.verificationUrl ? (
            <div>
              <a href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer" className="action-secondary">
                {certificate.verification === "lookup" ? siteCopy.openVerificationPage : siteCopy.verifyCertificate}
              </a>
              {certificate.verification === "lookup" && !certificate.verificationSteps && <p className="text-xs leading-relaxed text-muted-foreground">{siteCopy.verificationLookupNote}</p>}
            </div>
          ) : <p className="text-sm text-muted-foreground">{siteCopy.noOnlineVerification}</p>}
          {versions.length > 1 && (
            <div role="group" aria-label={siteCopy.certificateVariants} className="mt-2 flex flex-wrap gap-x-4 border-t border-border pt-1">
              {versions.map(({ label, file }, index) => (
                <button
                  key={file}
                  type="button"
                  aria-pressed={variant === index}
                  onClick={() => {
                    if (index === variant) return;
                    setVariant(index);
                    setZoomed(false);
                  }}
                  className="min-h-11 rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-primary aria-pressed:font-bold aria-pressed:text-primary aria-pressed:underline"
                >
                  {label && siteCopy.variant(label)}
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </DocumentDialog>
  );
}

export function Achievements() {
  const [category, setCategory] = useState<CertificateCategory | "">("");
  const [selected, setSelected] = useState<Certificate | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const results = certificates.filter((certificate) => !category || certificate.category === category);

  const closeModal = useCallback(() => {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="min-w-0 flex-1 basis-[27rem]">
          <FilterTabs label={siteCopy.certificateFilters} options={tabs} value={category} onChange={setCategory} />
        </div>
        <span role="status" className="ml-auto text-sm text-muted-foreground">{siteCopy.certificateCount(results.length)}</span>
      </div>
      <ul className="mt-3 divide-y divide-border border-b border-border">
        {results.map((certificate) => {
          const versions = getVersions(certificate);
          const image = certificate.thumbnail ?? versions.find(({ width, height }) => width && height);
          const primaryFile = certificate.certificateFile ?? versions[0]?.file;
          const verifyLabel = certificate.verification === "lookup" ? siteCopy.verifyWithId : siteCopy.verify;
          return (
            <li key={certificate.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-1 py-3 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
              <CertificateThumbnail image={image} />
              <div>
                <h2 className="text-lg leading-snug font-bold text-primary">{certificate.title}</h2>
                <p className="mt-1 text-sm">{certificate.issuer}</p>
                {certificate.programType && <p className="text-sm text-muted-foreground">{certificate.programType}</p>}
                {certificate.dateLabel && <p className="text-sm text-muted-foreground">{certificate.dateLabel}</p>}
                <CertificateIdLine {...certificate} />
              </div>
              <div className="col-span-2 flex flex-wrap gap-x-3 text-sm md:col-span-1 md:flex-col md:items-end">
                <div className="flex flex-wrap items-center gap-x-2">
                  {certificate.status === "Completed" && versions.length > 0 && certificate.showViewButton && (
                    <button
                      type="button"
                      className="action-primary"
                      aria-label={siteCopy.projectLinkLabel(siteCopy.preview, certificate.title)}
                      onClick={(event) => {
                        trigger.current = event.currentTarget;
                        setSelected(certificate);
                      }}
                    >
                      {siteCopy.preview}
                    </button>
                  )}
                  {primaryFile && certificate.showDownloadButton && (
                    <a href={primaryFile} download className="action-primary" aria-label={siteCopy.projectLinkLabel(siteCopy.download, certificate.title)}>
                      {certificate.showViewButton && <span aria-hidden="true" className="text-muted-foreground">/</span>}
                      {siteCopy.download}
                    </a>
                  )}
                </div>
                {certificate.verificationUrl ? (
                  <a href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer" className="action-primary" aria-label={siteCopy.projectLinkLabel(verifyLabel, certificate.title)}>{verifyLabel}</a>
                ) : <span className="self-center text-sm text-muted-foreground md:self-end">{siteCopy.noOnlineVerification}</span>}
              </div>
            </li>
          );
        })}
      </ul>
      {selected && <CertificateViewer key={selected.title} certificate={selected} onClose={closeModal} />}
    </div>
  );
}
