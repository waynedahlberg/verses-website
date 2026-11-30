import { AudioPlayer8 } from "@/components/audio-player8";
import { Cta68 } from "@/components/cta68";
import { Hero49 } from "@/components/hero49";
import { Hero569 } from "@/components/hero569";
import cueJson from "@/docs/3-nephi-11-11/audio-preview-3-nephi-11-11.json";
import { excerptFromWords, parseScriptureAudioCue } from "@/lib/scripture-audio";

const nephiSample = parseScriptureAudioCue(cueJson);

const bookPhoto =
  "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80";
const shelfPhoto =
  "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80";

export default function Home() {
  return (
    <main>
      <div id="verses" className="scroll-mt-24">
      <Hero49
        heading={
          <>
            Read the Scriptures
            <br />
            Every Day.
          </>
        }
        description="A scripture reader. Favorites, progress, and bookmarks stay on your device."
        buttons={{ primary: { text: "Contact", url: "/contact" } }}
        image={{ src: bookPhoto, alt: "An open book on a wooden table" }}
      />
      </div>
      <div id="text" className="scroll-mt-24">
      <Hero569
        headingLines={["The text", "is already", "in the app.", "Audio is a choice."]}
        description="Verses uses the internet only when you download Scripture Audio or send feedback. Nothing else leaves your device."
        primaryLabel="Privacy"
        primaryHref="/privacy"
        secondaryLabel="Contact"
        secondaryHref="/contact"
        image={{ src: shelfPhoto, alt: "Books standing in a row on a shelf" }}
        caption="The scripture text is built in. Audio downloads when you ask."
        badgeYears="V"
        badgeRing="Verses · a scripture reader · "
      />
      </div>
      <div id="audio" className="scroll-mt-24">
      <AudioPlayer8
        title="3 Nephi 11:11"
        author="The Book of Mormon"
        blurb="Scripture Audio is a download. The text is already in the app. This sample is the verse."
        details={["3 Nephi 11:11", "The Book of Mormon", "A sample"]}
        cover={{ background: "#8a5a00", foreground: "#fff8ec", accent: "#e8c27a" }}
        coverSrc="/images/volume-cover-bom-dark.png"
        sampleLabel="3 Nephi 11:11"
        excerpt={excerptFromWords(nephiSample.words)}
        audioSrc="/audio/audio-preview-3-nephi-11-11.m4a"
        wordTimings={nephiSample.words}
        narrator={{
          name: "Scripture Audio",
          bio: "Downloaded when you ask. Verses does not keep the request.",
        }}
      />
      </div>
      <div id="testflight" className="scroll-mt-24">
      <Cta68
        heading="Join the TestFlight"
        description="Help test Verses on your device."
        primaryLabel="Join the TestFlight"
        primaryHref="https://testflight.apple.com/join/tMuhWBDZ"
        screenSrc="https://res.cloudinary.com/dewmpixcd/image/upload/v1796022503/verses-website/homescreen_opt_yvfwu0.webp"
        backgroundSrc="https://res.cloudinary.com/dewmpixcd/image/upload/v1796022945/verses-website/blueprint_ri8opz.webp"
        qr={{
          src: "/images/qr/9dlIUnL-qrcode.svg",
          alt: "QR code",
          caption: "Scan code & join the TestFlight.",
        }}
      />
      </div>
    </main>
  );
}
