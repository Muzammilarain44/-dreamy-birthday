import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { PhotoGallery } from '../components/PhotoGallery.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, Hint, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 06 — Beautiful Memory Gallery */
export function Scene06({ onNext }) {
  return (
    <div className="scene-inner scene-06 scene-scrollable">
      <SceneBackground src={cfg.backgrounds.scene06} tone="soft" />
      <FloatingDecor seed={53} density={0.55} />
      <Eyebrow>{cfg.messages.galleryEyebrow}</Eyebrow>
      <SceneTitle>{cfg.messages.galleryTitle}</SceneTitle>
      <PhotoGallery items={cfg.gallery} />
      <Hint>{cfg.messages.galleryHint}</Hint>
      <PrimaryButton onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
    </div>
  );
}

export default Scene06;
