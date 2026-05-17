const NAV_ITEMS = ["Home", "Articles", "Trending", "Categories"];

const navStyles = {
  desktop: {
    wrapper: "hidden items-center gap-1 lg:flex",
    link: "rounded-2xl px-4 py-2 text-sm font-medium text-zinc-600 transition-all duration-300 hover:-translate-y-[1px] hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-[#172033] dark:hover:text-white",
  },
  mobile: {
    wrapper: "flex flex-col gap-1",
    link: "rounded-2xl px-4 py-3 text-sm font-medium text-zinc-700 transition-all duration-300 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-[#172033]",
  },
};

function HeaderNav({ variant = "desktop", onNavigate }) {
  const styles = navStyles[variant] ?? navStyles.desktop;

  return (
    <div className={styles.wrapper}>
      {NAV_ITEMS.map((item) => (
        <a key={item} href="/" onClick={onNavigate} className={styles.link}>
          {item}
        </a>
      ))}
    </div>
  );
}

export default HeaderNav;
