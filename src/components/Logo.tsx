const logoSrc = `${import.meta.env.BASE_URL}digitial_nomad_logo_bright.png`;

const Logo = () => (
  <span className="flex items-center">
    <img src={logoSrc} alt="" width={477} height={397} className="h-10 w-auto flex-shrink-0 md:h-12" />
    <span className="ml-3 whitespace-nowrap text-lg font-bold md:text-xl">
      <span className="text-white">Digital</span> <span className="text-slate-400">Nomad</span>
    </span>
  </span>
);

export default Logo;
