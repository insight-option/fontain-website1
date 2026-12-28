import type { CSSProperties } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import HeroTilt from "@/components/HeroTilt";
import { LogoMark } from "@/components/Logo";

type Channel = { href: string; label: string };

type Props = {
  name: string;
  /** Line under the name */
  via: string;
  /** The message the WhatsApp link opens with: it is written out here word by word */
  message: string;
  send: string;
  wa: string;
  phone: Channel;
  mail: Channel;
  place: Channel;
};

/**
 * Showpiece of the contact page: the ready WhatsApp message being written, with the button that
 * really sends it, and the other ways to reach us floating around the card. Every piece is a
 * working link.
 */
export default function ContactChat({ name, via, message, send, wa, phone, mail, place }: Props) {
  const words = message.split(" ");
  return (
    <HeroTilt className="chat-scene">
      <div className="chat-scene-tilt">
        <div className="chat-card">
          <div className="chat-head">
            <LogoMark size={38} />
            <span className="chat-head-text">
              <b>{name}</b>
              <span>{via}</span>
            </span>
            <span className="chat-head-icon" aria-hidden="true">
              <MessageCircle size={18} />
            </span>
          </div>
          <div className="chat-body">
            <span className="chat-typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p className="chat-bubble">
              {words.map((word, i) => (
                <span key={i} style={{ "--w": i } as CSSProperties}>
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="chat-send">
            <Send size={17} className="rtl:-scale-x-100" aria-hidden="true" />
            {send}
          </a>
        </div>
        <a href={phone.href} className="chat-orb is-phone" aria-label={phone.label}>
          <Phone size={19} aria-hidden="true" />
        </a>
        <a href={mail.href} className="chat-orb is-mail" aria-label={mail.label}>
          <Mail size={19} aria-hidden="true" />
        </a>
        <a href={place.href} target="_blank" rel="noopener noreferrer" className="chat-orb is-pin" aria-label={place.label}>
          <MapPin size={19} aria-hidden="true" />
        </a>
      </div>
    </HeroTilt>
  );
}
