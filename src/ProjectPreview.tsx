export default function ProjectPreview({ name }: { name: string }) {
  if (name === "Tally") return (
    <div className="project-preview preview-tally">
      <img src="/tally-login.png" alt="Tally sign-in screen" />
    </div>
  )
  if (name === "3D Room") return (
    <LivePreview
      className="preview-room"
      url="https://plan-your-3d-room.vercel.app/#home"
      title="3D Room interactive website preview"
    />
  )
  if (name === "Streetlight") return (
    <div className="project-preview preview-streetlight" role="img" aria-label="Illustration of a streetlight glowing over a road at night">
      <div className="streetlight-art" aria-hidden="true">
        <span className="streetlight-glow" />
        <span className="streetlight-post" />
        <span className="streetlight-arm" />
        <span className="streetlight-head" />
        <span className="streetlight-road" />
        <span className="streetlight-caption">coming soon</span>
      </div>
    </div>
  )
  if (name === "Sip") return (
    <div className="project-preview preview-sip" role="img" aria-label="Illustrated concept preview of Sip, a café connection app">
      <span className="preview-note">a little more connection.</span>
      <div className="sip-phone"><div className="phone-speaker" /><span className="sip-wordmark">sip.</span><p>Your people.<br />Your next coffee.</p><div className="coffee-art">☕</div><div className="sip-place">Find your corner <span>↗</span></div><div className="phone-tabs">⌂ <span>♡</span> ☺</div></div>
      <span className="preview-caption">CAFÉS + COMMUNITY</span>
    </div>
  )
  if (name === "GroundworkAI") return (
    <LivePreview
      className="preview-ground"
      url="https://ground-work-ai.vercel.app/"
      title="GroundworkAI interactive website preview"
    />
  )
  return null
}
function LivePreview({ className, url, title }: { className: string; url: string; title: string }) {
  return (
    <div className={`project-preview ${className} live-preview`}>
      <div className="live-preview-viewport">
        <iframe
          src={url}
          title={title}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </div>
    </div>
  )
}
