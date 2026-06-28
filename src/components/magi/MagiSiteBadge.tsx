import { useEffect, useState } from 'react';

import { magiTextConfig } from './magiTextConfig';

export const MagiSiteBadge = () => {
  const [siteUrl, setSiteUrl] = useState(magiTextConfig.siteBadge.fallbackUrl);

  useEffect(() => {
    setSiteUrl(window.location.href);
  }, []);

  return (
    <div className="shrink-0 border-b border-[#A8F1D9]/10 bg-black/72 px-3 py-1 text-center">
      <div className="mx-auto w-[min(84vw,720px)]">
        <p className="truncate text-[7px] leading-none text-[#A8F1D9]/42">
          {magiTextConfig.siteBadge.label}
        </p>
        <p className="magi-title-font mt-0.5 truncate text-[8px] leading-none text-[#dffff4]/62">
          {siteUrl}
        </p>
      </div>
    </div>
  );
};
