import { magiTextConfig } from './magiTextConfig';

export const MagiAuthorNote = () => (
  <section className="rounded-sm border border-[#A8F1D9]/14 bg-[#A8F1D9]/[0.035] p-3">
    <p className="text-[10px] tracking-[0.22em] text-[#A8F1D9]/56">
      {magiTextConfig.authorNote.eyebrow}
    </p>
    <p className="mt-2 text-xs leading-relaxed text-white/66">
      {magiTextConfig.authorNote.body}
    </p>
    <p className="mt-2 text-xs leading-relaxed text-[#ffd9c3]/72">
      {magiTextConfig.authorNote.repositoryLabel}: {magiTextConfig.authorNote.repositoryValue}
    </p>
  </section>
);
