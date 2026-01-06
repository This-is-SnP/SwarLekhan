import React from 'react';

interface MetadataHeaderProps {
  raag: string;
  setRaag: (v: string) => void;
  comp: string;
  setComp: (v: string) => void;
  taal: string;
  setTaal: (v: string) => void;
  bandishName: string;
  setBandishName: (v: string) => void;
}

const MetadataHeader: React.FC<MetadataHeaderProps> = ({
  raag, setRaag, comp, setComp, taal, setTaal, bandishName, setBandishName
}) => {
  const inputBaseClasses = "w-full bg-transparent border-b border-zinc-600 font-bold text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-white text-center transition-all py-1";

  return (
    <div className="metadata-header w-full max-w-2xl mx-auto flex flex-col items-center gap-4 mb-10 text-center no-print">
      <input
        type="text"
        value={raag}
        onChange={(e) => setRaag(e.target.value)}
        placeholder="Raag (e.g. Yaman, Bhairav)"
        className={`${inputBaseClasses} text-3xl`}
      />
      <input
        type="text"
        value={comp}
        onChange={(e) => setComp(e.target.value)}
        placeholder="Composition Type (e.g. Bada Khayal, Chhota Khayal)"
        className={`${inputBaseClasses} text-lg italic`}
      />
      <input
        type="text"
        value={taal}
        onChange={(e) => setTaal(e.target.value)}
        placeholder="Taal / Tempo (e.g. Teentaal, Vilambit)"
        className={`${inputBaseClasses} text-md tracking-wide`}
      />
      <input
        type="text"
        value={bandishName}
        onChange={(e) => setBandishName(e.target.value)}
        placeholder="Bandish Name / Mukhda"
        className={`${inputBaseClasses} text-xl`}
      />
      <div className="w-16 h-1 bg-zinc-900 rounded-full mt-2" />
    </div>
  );
};

export default MetadataHeader;