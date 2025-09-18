import GooglePlay from "../assets/footer/google-play.png";
import AppStor from "../assets/footer/app-store.png";
import Chrom from "../assets/footer/chrom.png";

import Fb from "../assets/footer/fb.svg";
import Insta from "../assets/footer/insta.svg";
import In from "../assets/footer/in.svg";
import Yt from "../assets/footer/yt.svg";
import X from "../assets/footer/x.svg";
import T from "../assets/footer/t.svg";


const Footer = () => {
  return (
    <footer className="bg-[#4fd1a1] pt-12 mt-16">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Column 1 */}
        <div>
          <h3 className="font-semibold mb-4">ABOUT</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">About us</a></li>
            <li><a href="#">Contact info</a></li>
            <li><a href="#">Reviews</a></li>
            <li><a href="#">Platform tour</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-semibold mb-4">PRODUCT OVERVIEW</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">Platform Overview</a></li>
            <li><a href="#">Strategy Development Tools</a></li>
            <li><a href="#">Deep Analysis & Charting Tools</a></li>
            <li><a href="#">AI Strategy Lab</a></li>
            <li><a href="#">Trading Assistant</a></li>
            <li><a href="#">Pricing Plans</a></li>
            <li><a href="#">Compare Plans</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="font-semibold mb-4">LEARN ABOUT TRADING</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">Chart patterns</a></li>
            <li><a href="#">Technical indicators</a></li>
            <li><a href="#">Candlestick patterns</a></li>
            <li><a href="#">Stock trading strategies</a></li>
            <li><a href="#">Options trading strategies</a></li>
            <li><a href="#">Browse Articles</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="font-semibold mb-4">LEARN HOW TO USE KLYPTO</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">Klypto University</a></li>
            <li><a href="#">Video Library</a></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Software Updates</a></li>
            <li><a href="#">Read the Blog</a></li>
          </ul>
        </div>

        {/* Column 5 */}
        <div>
          <h3 className="font-semibold mb-4">HELP & SUPPORT</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">Help support center</a></li>
            <li><a href="#">Email support team</a></li>
            <li><a href="#">Phone & address</a></li>
            <li><a href="#">System & status</a></li>
            <li><a href="#">Schedule 1-on-1 training</a></li>
            <li><a href="#">Bug bounty program</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
        </div>
      </div>

      {/* Middle Section */}
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center border-t border-b border-[#7ddfbb] border-opacity-50 mt-8">

        {/* Social Icons */}
        <div className="flex flex-col items-center md:items-start gap-2 mt-4 md:mt-0">
          <p className="text-sm text-center md:text-left">
            Automated technical analysis software. For traders, by traders.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#"><img src={Fb} className="h-6" /></a>
            <a href="#"><img src={Insta}alt="Twitter" className="h-6" /></a>
            <a href="#"><img src={In} alt="LinkedIn" className="h-6" /></a>
            <a href="#"><img src={Yt} alt="YouTube" className="h-6" /></a>
            <a href="#"><img src={X} alt="YouTube" className="h-6" /></a>
            <a href="#"><img src={T} alt="YouTube" className="h-6" /></a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-sm text-center md:text-left">
          <p className="mb-1">M-F 9AM-5PM CST</p>
          <p>(855) 5-KLYPTO</p>
          <p>(855) 597-9870</p>
        </div>

        {/* App Buttons */}
        <div className="mt-4 md:mt-0">
          <p className="text-sm mb-2">GET KLYPTO APPS</p>
          <div className="flex gap-2">
            <img src={GooglePlay} alt="Google Play" className="h-10" />
            <img src={AppStor} alt="Google Play" className="h-10" />
            <img src={Chrom} alt="Google Play" className="h-10" />

          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="bg-[#4fd1a1] text-xs text-center py-6 px-6">
        <p className="max-w-4xl mx-auto leading-relaxed">
          © 2025 Klypto LLC. All rights reserved.
          Klypto is a comprehensive suite made exclusively for technical analysis and trading tools.
          Past performance is not indicative of future results.
          Please read our terms and conditions before making any trading decisions.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-4 text-[11px]">
          <a href="#">Accessibility Statement</a>
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Data & Risk Disclosures</a>
          <a href="#">Refund Policy</a>
          <a href="#">Developer Agreement</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;