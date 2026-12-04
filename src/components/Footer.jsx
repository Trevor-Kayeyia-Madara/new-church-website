import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { footerContact } from '../data/homepageImages'

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-maroon text-white py-12">
      <div className="w-full px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Church Identity */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <img src="/logo.png" alt="Deliverance Church International – Utawala" className="w-[50px] h-[50px] object-contain" />
              <div className="font-heading font-black text-sm leading-[1.08] tracking-tight text-white flex flex-col">
                <strong>Deliverance Church</strong>
                <span className="text-accent text-[0.55rem] uppercase tracking-[0.13em] mt-1">International – Utawala</span>
              </div>
            </Link>
            <p className="text-accent font-semibold text-sm">THE CHURCH OF CHOICE</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-white/90 hover:text-accent transition-colors">Home</Link>
              <Link to="/our-journey" className="text-sm text-white/90 hover:text-accent transition-colors">Our Journey</Link>
              <Link to="/pastoral-team" className="text-sm text-white/90 hover:text-accent transition-colors">Pastoral Team</Link>
              <Link to="/mission-vision" className="text-sm text-white/90 hover:text-accent transition-colors">Mission &amp; Vision</Link>
              <Link to="/ministries" className="text-sm text-white/90 hover:text-accent transition-colors">Ministries</Link>
              <Link to="/departments" className="text-sm text-white/90 hover:text-accent transition-colors">Departments</Link>
              <Link to="/micro-churches" className="text-sm text-white/90 hover:text-accent transition-colors">Micro Churches</Link>
            </nav>
          </div>

          {/* More */}
          <div>
            <h3 className="text-base font-bold mb-4">More</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/sermons" className="text-sm text-white/90 hover:text-accent transition-colors">Sermons & Live</Link>
              <Link to="/events" className="text-sm text-white/90 hover:text-accent transition-colors">Events</Link>
              <Link to="/gallery" className="text-sm text-white/90 hover:text-accent transition-colors">Gallery</Link>
              <Link to="/prayer-giving" className="text-sm text-white/90 hover:text-accent transition-colors">Prayer &amp; Giving</Link>
            </nav>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-base font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <p className="flex items-start gap-2 text-sm text-white/90">
                <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{footerContact.address}</span>
              </p>
              <p className="flex items-center gap-2 text-sm text-white/90">
                <Phone size={16} className="text-accent flex-shrink-0" aria-hidden="true" />
                <span>{footerContact.phone}</span>
              </p>
              <p className="flex items-center gap-2 text-sm text-white/90">
                <Mail size={16} className="text-accent flex-shrink-0" aria-hidden="true" />
                <span>{footerContact.email}</span>
              </p>
            </div>

            {/* Social Media - Only display verified accounts */}
            <div className="mt-4 flex gap-3">
              {footerContact.social.youtube && (
                <a href={footerContact.social.youtube} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition-colors" aria-label="YouTube">
                  YouTube
                </a>
              )}
              {footerContact.social.facebook && (
                <a href={footerContact.social.facebook} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition-colors" aria-label="Facebook">
                  Facebook
                </a>
              )}
              {footerContact.social.instagram && (
                <a href={footerContact.social.instagram} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition-colors" aria-label="Instagram">
                  Instagram
                </a>
              )}
              {footerContact.social.tiktok && (
                <a href={footerContact.social.tiktok} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition-colors" aria-label="TikTok">
                  TikTok
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/20 text-xs text-white/70 text-center">
          <p>&copy; {new Date().getFullYear()} Deliverance Church International – Utawala. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
