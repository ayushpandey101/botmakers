const Footer = () => {
  return (
    <footer className="border-t border-neutral-800 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="flex flex-col gap-12 sm:flex-row sm:gap-24">
            <div>
              <h3 className="mb-6 font-bold uppercase text-white">Quick Links</h3>
              <ul className="space-y-3 text-sm font-medium text-neutral-400">
                <li><a href="#" className="hover:text-white">The Arena</a></li>
                <li><a href="#" className="hover:text-white">Episodes</a></li>
                <li><a href="#" className="hover:text-white">National Rankings</a></li>
                <li><a href="#" className="hover:text-white">Programs</a></li>
                <li><a href="#" className="hover:text-white">Rulebooks</a></li>
              </ul>
            </div>
            <div className="pt-0 sm:pt-11">
              <ul className="space-y-3 text-sm font-medium text-neutral-400">
                <li><a href="#" className="hover:text-white">Join the Team</a></li>
                <li><a href="#" className="hover:text-white">Sponsorships</a></li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Legal</a></li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-bold uppercase text-white">Social Media</h3>
            <div className="flex gap-4 text-neutral-400">
              <a href="#" className="transition hover:opacity-75">
                <img src="https://cdn.simpleicons.org/youtube/white" alt="YouTube" className="h-6 w-6" />
              </a>
              <a href="#" className="transition hover:opacity-75">
                <img src="https://cdn.simpleicons.org/instagram/white" alt="Instagram" className="h-6 w-6" />
              </a>
              <a href="#" className="transition hover:opacity-75">
                <img src="https://cdn.simpleicons.org/facebook/white" alt="Facebook" className="h-6 w-6" />
              </a>
              <a href="#" className="transition hover:opacity-75">
                <img src="https://cdn.simpleicons.org/x/white" alt="X (Twitter)" className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
