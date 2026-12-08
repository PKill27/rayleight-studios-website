import { useEffect, useId, useRef, useState } from 'react';
import assetMeta from '../../data/pressAssetMeta.json';

const VIDEO_EXT = ['mp4', 'webm', 'mov'];
const IMAGE_EXT = ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'];

function formatBytes(bytes) {
  if (bytes < 1_000_000) return `${Math.max(1, Math.round(bytes / 1000))} KB`;
  const mb = bytes / 1_000_000;
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
}

// Everything the tile and the preview need to know about one file.
// Size, dimensions and thumbnails come from scripts/optimize_media.py;
// a file the script has not seen yet still works, with less detail.
function describeAsset({ href, text, poster }) {
  const ext = href.split('.').pop().toLowerCase();
  const kind = VIDEO_EXT.includes(ext) ? 'video' : IMAGE_EXT.includes(ext) ? 'image' : 'file';
  const meta = assetMeta[href] ?? {};
  const detail = [ext === 'jpeg' ? 'JPG' : ext.toUpperCase()];
  if (meta.width) detail.push(`${meta.width}×${meta.height}`);
  if (meta.bytes) detail.push(formatBytes(meta.bytes));

  return {
    href,
    text,
    kind,
    detail: detail.join(' · '),
    thumb: poster ? assetMeta[poster]?.thumb ?? poster : meta.thumb,
    preview: meta.preview ?? href,
  };
}

function AssetPreviewDialog({ asset, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (asset && !dialog.open) dialog.showModal();
    if (!asset && dialog.open) dialog.close();
  }, [asset]);

  return (
    <dialog
      ref={dialogRef}
      className="asset-preview"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // A click that lands on the dialog itself is a click on the backdrop.
        if (e.target === dialogRef.current) dialogRef.current.close();
      }}
    >
      {asset && (
        <div className="asset-preview-frame">
          <div className="asset-preview-bar">
            <div className="asset-preview-heading">
              <h2 id={titleId} className="asset-preview-title">{asset.text}</h2>
              <p className="asset-preview-detail">{asset.detail}</p>
            </div>
            <a className="press-asset-download" href={asset.href} download>
              <i className="bi bi-download" aria-hidden="true" />
              Download
            </a>
            <button
              type="button"
              className="asset-preview-close"
              aria-label="Close preview"
              onClick={() => dialogRef.current.close()}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </div>
          <div className="asset-preview-stage">
            {asset.kind === 'video' ? (
              <video src={asset.href} controls autoPlay playsInline />
            ) : (
              <img src={asset.preview} alt={asset.text} />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

function AssetTile({ asset, showMedia, onPreview }) {
  const canPreview = asset.kind !== 'file';

  return (
    <li className="press-asset-tile">
      {canPreview && (
        <button
          type="button"
          className="press-asset-thumb"
          aria-label={`Preview ${asset.text}`}
          onClick={() => onPreview(asset)}
        >
          {asset.thumb ? (
            <img src={asset.thumb} alt="" loading="lazy" decoding="async" />
          ) : asset.kind === 'image' ? (
            <img src={asset.href} alt="" loading="lazy" decoding="async" />
          ) : (
            // No poster: let the browser fetch only enough to show the first frame,
            // and only once the group has been opened.
            showMedia && (
              <video src={`${asset.href}#t=0.1`} preload="metadata" muted playsInline tabIndex={-1} />
            )
          )}
          {asset.kind === 'video' && (
            <span className="press-asset-play" aria-hidden="true">
              <i className="bi bi-play-fill" />
            </span>
          )}
        </button>
      )}
      <div className="press-asset-caption">
        <span className="press-asset-name">{asset.text}</span>
        <span className="press-asset-detail">{asset.detail}</span>
      </div>
      <a
        className="press-asset-download"
        href={asset.href}
        download
        aria-label={`Download ${asset.text}, ${asset.detail}`}
      >
        <i className="bi bi-download" aria-hidden="true" />
        Download
      </a>
    </li>
  );
}

export default function PressAssetItem({ label, links }) {
  const [expanded, setExpanded] = useState(false);
  const [everExpanded, setEverExpanded] = useState(false);
  const [previewAsset, setPreviewAsset] = useState(null);
  const panelId = useId();

  const toggle = () => {
    setExpanded((open) => !open);
    setEverExpanded(true);
  };

  return (
    <>
      <div className="press-asset-item">
        <button
          type="button"
          className={`press-asset-trigger ${expanded ? 'expanded' : ''}`}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={toggle}
        >
          {label}
          <i className="bi bi-chevron-down" aria-hidden="true" />
        </button>
        <div id={panelId} className={`press-asset-dropdown ${expanded ? 'is-open' : ''}`}>
          <div className="press-asset-dropdown-inner">
            <ul className="press-asset-dropdown-content">
              {links.map((link) => (
                <AssetTile
                  key={link.href}
                  asset={describeAsset(link)}
                  showMedia={everExpanded}
                  onPreview={setPreviewAsset}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
      <AssetPreviewDialog asset={previewAsset} onClose={() => setPreviewAsset(null)} />
    </>
  );
}
