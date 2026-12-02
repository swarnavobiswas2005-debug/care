"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Volume2, VolumeX, Play, Download, Heart, MessageCircle, Calendar } from "lucide-react";
import Link from "next/link";

type Emotion = "romantic" | "sad" | "joyful";

const EMOTION_CONFIG = {
  romantic: {
    bg: "from-[#2B0810]/20 to-transparent",
    textHighlight: "text-[#8B5E66]",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-piano-112135.mp3", // romantic piano
  },
  sad: {
    bg: "from-slate-900/20 to-transparent",
    textHighlight: "text-slate-500",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_a161ed8087.mp3?filename=sad-piano-107722.mp3", // sad piano
  },
  joyful: {
    bg: "from-amber-200/20 to-transparent",
    textHighlight: "text-amber-600",
    audioUrl: "https://cdn.pixabay.com/download/audio/2021/11/24/audio_3d1a84f553.mp3?filename=upbeat-acoustic-96265.mp3", // joyful acoustic
  }
};

function determineEmotion(text: string, type?: string): Emotion {
  if (type === "apology") return "sad";
  if (type === "birthday" || type === "christmas") return "joyful";
  if (type === "proposal" || type === "anniversary" || type === "love-letter") return "romantic";

  if (!text) return "romantic";
  const t = text.toLowerCase();
  
  const sadWords = ["sorry", "forgive", "regret", "hurt", "mistake", "wrong", "sad", "apologize", "pain"];
  const joyfulWords = ["happy", "birthday", "celebrate", "party", "joy", "laugh", "amazing", "cheers", "fun", "congrats"];
  
  let sadScore = sadWords.filter(w => t.includes(w)).length;
  let joyScore = joyfulWords.filter(w => t.includes(w)).length;
  
  if (sadScore > joyScore && sadScore > 0) return "sad";
  if (joyScore > sadScore && joyScore > 0) return "joyful";
  return "romantic";
}

const getYoutubeData = (url: string, explicitStart?: string | number, explicitEnd?: string | number) => {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:.*v=|.*\/|.*embed\/))([^&?]*)/);
  if (!match) return null;
  
  const id = match[1];
  let start = explicitStart ? parseInt(explicitStart.toString(), 10) : 0;
  let end = explicitEnd ? parseInt(explicitEnd.toString(), 10) : 0;

  // URL params override explicit fields for backward compatibility
  const tMatch = url.match(/[?&](?:t|start)=([^&]+)/);
  if (tMatch) {
    const timeStr = tMatch[1];
    start = 0;
    if (timeStr.includes('m') || timeStr.includes('s')) {
      const min = timeStr.match(/(\d+)m/);
      const sec = timeStr.match(/(\d+)s/);
      if (min) start += parseInt(min[1]) * 60;
      if (sec) start += parseInt(sec[1]);
    } else {
      start = parseInt(timeStr, 10);
    }
  }
  
  return { id, start, end };
};

const getSpotifyData = (url: string) => {
  if (!url) return null;
  const match = url.match(/spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/);
  return match ? { type: match[1], id: match[2] } : null;
};

// Floating Elements Component
const FloatingElements = ({ emotion, type, isCinematic }: { emotion: Emotion, type?: string, isCinematic?: boolean }) => {
  const [elements, setElements] = useState<{ id: number; left: string; animationDuration: string; delay?: string; size?: number }[]>([]);

  useEffect(() => {
    const newElements = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 8 + 6}s`,
      delay: `${Math.random() * 5}s`,
      size: Math.random() * 6 + 2
    }));
    setElements(newElements);
  }, [emotion]);

  if (type === 'christmas') {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {elements.map(el => (
          <motion.div
            key={el.id}
            initial={{ y: "-10vh", opacity: 0 }}
            animate={{ y: "110vh", opacity: [0, 0.75, 0], x: [0, 20, -20, 0] }}
            transition={{ duration: parseFloat(el.animationDuration), repeat: Infinity, delay: parseFloat(el.delay as string) }}
            className={`absolute select-none ${isCinematic ? 'text-[#F3E5AB]' : 'text-[#1B4332]/40'}`}
            style={{
              left: el.left,
              fontSize: `${(el.size || 4) * 2.5}px`,
              textShadow: isCinematic ? '0 0 10px rgba(243,229,171,0.5)' : 'none',
            }}
          >
            ❄
          </motion.div>
        ))}
      </div>
    );
  }

  if (emotion === 'romantic') {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {elements.map(el => (
          <motion.div
            key={el.id}
            initial={{ y: "110vh", opacity: 0, scale: 0.5 }}
            animate={{ y: "-10vh", opacity: [0, Math.random() * 0.5 + 0.3, 0], x: [0, Math.random() * 40 - 20, 0] }}
            transition={{ duration: parseFloat(el.animationDuration), repeat: Infinity, delay: parseFloat(el.delay as string) }}
            className={`absolute rounded-full blur-[1px] ${isCinematic ? 'bg-white' : 'bg-rose-400'}`}
            style={{ 
              left: el.left,
              width: `${el.size}px`,
              height: `${el.size}px`,
              boxShadow: isCinematic ? '0 0 10px rgba(255,255,255,0.8)' : '0 0 10px rgba(251,113,133,0.8)'
            }}
          />
        ))}
      </div>
    );
  }

  if (emotion === 'sad') {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {elements.map((el, i) => (
          <motion.div
            key={el.id}
            initial={{ y: "-10vh", opacity: 0 }}
            animate={{ y: "110vh", opacity: [0, 0.4, 0] }}
            transition={{ duration: parseFloat(el.animationDuration) * 0.6, repeat: Infinity, delay: parseFloat(el.delay as string) }}
            className={`absolute w-[1px] h-16 ${isCinematic ? 'bg-white/20' : 'bg-blue-400/30'}`}
            style={{ left: el.left }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map(el => (
        <motion.div
          key={el.id}
          initial={{ y: "-10vh", opacity: 0 }}
          animate={{ y: "110vh", opacity: [0, 0.6, 0], x: [0, Math.random() * 60 - 30, 0] }}
          transition={{ duration: parseFloat(el.animationDuration), repeat: Infinity, delay: parseFloat(el.delay as string) }}
          className={`absolute rounded-full blur-[1px] ${isCinematic ? 'bg-amber-100' : 'bg-amber-400'}`}
          style={{ 
            left: el.left,
            width: `${el.size}px`,
            height: `${el.size}px`,
            boxShadow: isCinematic ? '0 0 12px rgba(254,243,199,0.5)' : '0 0 12px rgba(251,191,36,0.5)'
          }}
        />
      ))}
    </div>
  );
};

import CryptoJS from "crypto-js";
import { useNetworkQuality } from "@/hooks/useNetworkQuality";

export default function PublicExperienceClient({ 
  content: initialContent, 
  template 
}: { 
  content: any, 
  template: string 
}) {
  const [content, setContent] = useState<any>(initialContent.encrypted ? null : initialContent);
  const [decryptionFailed, setDecryptionFailed] = useState(false);

  useEffect(() => {
    if (initialContent.encrypted) {
      const hashKey = window.location.hash.slice(1);
      if (hashKey && initialContent.ciphertext) {
        try {
          const bytes = CryptoJS.AES.decrypt(initialContent.ciphertext, hashKey);
          const decrypted = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
          setContent(decrypted);
        } catch (e) {
          console.error("Failed to decrypt", e);
          setDecryptionFailed(true);
        }
      } else {
        setDecryptionFailed(true);
      }
    }
  }, [initialContent]);

  const [emotion, setEmotion] = useState<Emotion>("romantic");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isHighSpeed = useNetworkQuality();

  const ytData = content ? getYoutubeData(content.youtubeUrl, content.youtubeStart, content.youtubeEnd) : null;
  const spotifyData = content ? getSpotifyData(content.youtubeUrl) : null;

  useEffect(() => {
    if (content) {
      // Analyze emotion on mount
      const fullText = `${content.title || ""} ${content.message || ""}`;
      setEmotion(determineEmotion(fullText, content.experienceType));
    }
  }, [content]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
    }
  }, []);

  const toggleAudio = () => {
    if (ytData || spotifyData) {
      setIsPlaying(!isPlaying);
      return;
    }

    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const startExperience = () => {
    setHasStarted(true);
    setIsPlaying(true);
    if (!ytData && !spotifyData && audioRef.current) {
      audioRef.current.play().catch(err => {
        console.log("Audio autoplay prevented", err);
      });
    }
  };

  if (decryptionFailed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] text-[#110B0D] p-6 text-center">
        <div>
          <h1 className="text-3xl font-display mb-4">Letter Locked 🔒</h1>
          <p className="text-black/60 max-w-md mx-auto">This letter is end-to-end encrypted, but the secret key is missing from the URL. Please ask the sender to share the full link again.</p>
        </div>
      </div>
    );
  }

  if (!content) {
    return <div className="min-h-screen bg-[#FDFBF7]"></div>;
  }

  const containsBengali = (text: string) => /[\u0980-\u09FF]/.test(text || '');
  const titleFont = containsBengali(content.title || "") ? 'font-bengali' : emotion === 'sad' ? 'font-cormorant' : emotion === 'joyful' ? 'font-quicksand font-bold' : 'font-display';
  const messageFont = containsBengali(content.message || "") ? 'font-bengali text-xl md:text-2xl' : emotion === 'sad' ? 'font-cormorant' : emotion === 'joyful' ? 'font-quicksand font-medium' : 'font-serif';
  const senderFont = containsBengali(content.sender || "") ? 'font-bengali text-[#8B0000]' : emotion === 'sad' ? 'font-cormorant italic text-slate-500' : emotion === 'joyful' ? 'font-quicksand font-bold text-amber-500' : 'font-display italic text-[#8B5E66]';
  const recipientFont = containsBengali(content.recipient || "") ? 'font-bengali text-[#8B5E66]' : '';

  const config = EMOTION_CONFIG[emotion];
  const isCinematic = template === 'cinematic';
  const isDark = isCinematic || emotion === 'sad';
  
  const rawMessageImages: string[] = content.messageImages || (content.messageImage ? [content.messageImage] : []);
  const messageImages: string[] = rawMessageImages.filter(() => !content.imageExpiresAt || Date.now() < content.imageExpiresAt);

  // The landing cover to require user interaction for audio playback
  if (!hasStarted) {
    const rawDate = new Date();
    const formattedDateWithSpaces = rawDate.toLocaleDateString('en-GB').split('/').join(' . ');
    const formattedDateWithoutSpaces = rawDate.toLocaleDateString('en-GB').split('/').join('.');
    
    return (
      <main 
        className={`min-h-screen flex flex-col items-center justify-center relative overflow-hidden select-none ${content.experienceType === 'christmas' ? 'bg-gradient-to-br from-[#0A1F16] via-[#163628] to-[#2B0810]' : 'bg-gradient-to-br from-[#381621] to-[#1E090F]'}`}
        onContextMenu={(e) => e.preventDefault()}
      >
        {isHighSpeed ? (
          <div className="fixed inset-0 pointer-events-none z-30 opacity-5 mix-blend-screen bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')]" style={{ backgroundSize: '100px 100px' }} />
        ) : (
          <div className="fixed inset-0 pointer-events-none z-30 opacity-20 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_100%)]" />
        )}
        <FloatingElements emotion={emotion} type={content.experienceType} isCinematic={true} />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-40 w-full max-w-[520px] px-6"
        >
          {/* Main Card */}
          <div className="bg-[#FDFBF7] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative border border-white/5">
            {/* Mac Header */}
            <div className={`h-12 flex items-center px-5 gap-2.5 relative ${content.experienceType === 'christmas' ? 'bg-[#0F261C]' : 'bg-[#2E131A]'}`}>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <span className="text-[#847378] text-[11px] font-sans font-medium tracking-wide">for-you.care</span>
              </div>
            </div>

            {/* Card Content */}
            <div className="pt-28 pb-24 px-8 flex flex-col items-center text-center">
              <h2 className="font-serif italic text-3xl md:text-4xl text-[#4A1D27] mb-2">
                Hey, {content.recipient || "there"}...
              </h2>
              <h1 className="font-display text-5xl md:text-[64px] text-[#110B0D] leading-[1.1] mb-6">
                {content.experienceType === 'christmas' ? 'A Christmas letter for you.' : 'I wrote you a letter.'}
              </h1>
              
              <div className="font-mono text-xs font-medium tracking-widest text-black/40 mb-12">
                {formattedDateWithSpaces}
              </div>

              <button 
                onClick={startExperience}
                className={`${content.experienceType === 'christmas' ? 'bg-[#1B4332] hover:bg-[#133224]' : 'bg-[#391520] hover:bg-[#4A1D2B]'} text-white transition-colors rounded-full px-8 py-3.5 flex items-center gap-3 font-medium text-[15px] shadow-xl transform hover:scale-105 duration-300`}
              >
                <Heart size={16} fill="currentColor" className="text-white" /> {content.experienceType === 'christmas' ? 'Open Christmas Letter' : 'Open My Letter'}
              </button>
            </div>
          </div>

          {/* Floating Widgets */}
          {content.sender && (
            <motion.div 
              initial={{ opacity: 0, y: 20, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
              className="absolute -top-4 -right-4 md:-right-12 bg-[#2E131A] border border-white/10 text-white rounded-2xl p-2.5 pr-5 flex items-center gap-3 shadow-2xl z-50"
            >
              <div className="bg-white/10 p-2.5 rounded-full">
                <MessageCircle size={16} />
              </div>
              <span className="text-sm font-medium tracking-wide">A message from {content.sender}</span>
            </motion.div>
          )}

          {messageImages.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, x: -20, rotate: 10 }}
              animate={{ opacity: 1, x: 0, rotate: 4 }}
              transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
              className="absolute top-1/4 -left-6 md:-left-16 bg-[#391520] border border-white/10 text-white rounded-2xl p-3 pr-5 flex items-center gap-3.5 shadow-2xl z-50"
            >
              <div className="bg-white/10 p-2.5 rounded-full text-[#E0909A]">
                <Heart size={16} fill="currentColor" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] text-white/50 font-medium tracking-wide leading-tight mb-0.5">Memories added</span>
                <span className="text-[15px] font-semibold leading-tight">{messageImages.length} photo{messageImages.length !== 1 ? 's' : ''}</span>
              </div>
            </motion.div>
          )}

          <motion.div 
            initial={{ opacity: 0, y: 20, rotate: -5 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
            className="absolute -bottom-8 -right-4 md:-right-12 bg-[#2E131A] border border-white/10 text-white rounded-2xl p-3 pr-5 flex items-center gap-3.5 shadow-2xl z-50"
          >
            <div className="bg-white/10 p-2.5 rounded-full text-[#BCA79E]">
              <Calendar size={16} />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[11px] text-white/50 font-medium tracking-wide leading-tight mb-0.5">Together since</span>
              <span className="text-[15px] font-semibold leading-tight">{formattedDateWithoutSpaces}</span>
            </div>
          </motion.div>

        </motion.div>
      </main>
    );
  }

  return (
    <main 
      className={`min-h-screen transition-colors duration-1000 overflow-hidden relative select-none ${isCinematic ? 'bg-[#110B0D] text-white' : 'bg-[#FDFBF7] text-[#110B0D]'}`}
      onContextMenu={(e) => e.preventDefault()}
    >
      
      {!ytData && !spotifyData && (
        <audio 
          ref={audioRef}
          src={config.audioUrl}
          loop
        />
      )}

      {ytData && isPlaying && (
        <iframe
          src={`https://www.youtube.com/embed/${ytData.id}?autoplay=1&loop=1&playlist=${ytData.id}&controls=0&showinfo=0&autohide=1${ytData.start ? `&start=${ytData.start}` : ''}${ytData.end ? `&end=${ytData.end}` : ''}`}
          allow="autoplay"
          className="hidden"
        />
      )}

      {spotifyData && isPlaying && (
        <div className="fixed bottom-6 right-6 z-50 w-[300px] shadow-2xl rounded-2xl overflow-hidden border border-white/10 transition-all duration-500 hover:scale-105">
          <iframe 
            src={`https://open.spotify.com/embed/${spotifyData.type}/${spotifyData.id}?utm_source=generator&theme=0`} 
            width="100%" 
            height="80" 
            frameBorder="0" 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
            className="block"
          />
        </div>
      )}

      <FloatingElements emotion={emotion} type={content.experienceType} isCinematic={isCinematic} />
      
      {/* Audio Control */}
      <button 
        onClick={toggleAudio}
        className={`fixed top-8 right-8 z-50 p-4 rounded-full backdrop-blur-md transition-all ${
          isCinematic ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/5 text-black hover:bg-black/10'
        }`}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      <div className={`absolute inset-0 bg-gradient-to-b ${config.bg} h-[60vh] pointer-events-none transition-all duration-1000`} />
      
      {isCinematic && (
        <>
          {isHighSpeed ? (
            <div className="fixed inset-0 pointer-events-none z-30 opacity-5 mix-blend-screen bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')]" style={{ backgroundSize: '100px 100px' }} />
          ) : (
            <div className="fixed inset-0 pointer-events-none z-30 opacity-20 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_100%)]" />
          )}
        </>
      )}
      
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.8
            }
          }
        }}
        className="max-w-3xl mx-auto px-6 py-24 flex flex-col items-center text-center relative z-20"
      >
        <motion.div 
          variants={{
            hidden: { opacity: 0, scale: 0.8, y: 20 },
            visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.5, ease: "easeOut" } }
          }}
          className="w-40 h-40 rounded-full border-4 border-white shadow-2xl mb-12 relative pointer-events-none bg-white"
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-gray-200">
             {content.uploadedImage && (!content.imageExpiresAt || Date.now() < content.imageExpiresAt) ? (
               <motion.img 
                 animate={isCinematic ? { scale: [1, 1.15], filter: ['brightness(1)', 'brightness(0.85)'] } : {}}
                 transition={isCinematic ? { duration: 15, ease: "linear", repeat: Infinity, repeatType: "reverse" } : {}}
                 src={content.uploadedImage} 
                 alt="Profile" 
                 className="w-full h-full object-cover" 
               />
             ) : (
               <motion.div 
                 animate={isCinematic ? { scale: [1, 1.15], filter: ['brightness(1)', 'brightness(0.85)'] } : {}}
                 transition={isCinematic ? { duration: 15, ease: "linear", repeat: Infinity, repeatType: "reverse" } : {}}
                 className={`w-full h-full ${isHighSpeed ? "bg-[url('https://images.unsplash.com/photo-1518134346374-184f9d21cb29?q=40&w=400&auto=format&fit=crop')] bg-cover bg-center" : "bg-gradient-to-br from-[#EAE8E3] to-[#D5D2CC]"}`} 
               />
             )}
          </div>
        </motion.div>
        
        <motion.p 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
          }}
          className={`${recipientFont ? recipientFont : `font-display italic text-2xl mb-6 transition-colors duration-1000 ${config.textHighlight}`}`}
        >
          For {content.recipient || "Someone Special"}
        </motion.p>
        
        <motion.h1 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
          }}
          className={`text-5xl md:text-7xl leading-tight mb-16 max-w-4xl ${titleFont} ${isCinematic ? 'drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]' : ''}`}
        >
          {content.title || "A special message..."}
        </motion.h1>

        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 1.5, ease: "easeOut" } }
          }}
          className={`w-full max-w-2xl text-left whitespace-pre-wrap text-lg md:text-xl leading-relaxed ${messageFont} ${isCinematic ? 'text-white/80 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]' : 'text-black/80'}`}
        >
          {content.message}
        </motion.div>

        {messageImages.length > 0 && (
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.9, y: 20 },
              visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.5, ease: "easeOut" } }
            }}
            className={`w-full mt-16 max-w-4xl`}
          >
            {messageImages.length === 1 && (
              <div className={`relative group max-w-xl mx-auto rounded-2xl overflow-hidden shadow-2xl ${isCinematic ? 'ring-4 ring-white/10' : 'border-4 border-white'}`}>
                <img src={messageImages[0]} alt="Special memory" className="w-full h-auto object-cover" />
                <a href={messageImages[0]} download="memory.jpg" className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                  <Download size={20} />
                </a>
              </div>
            )}

            {messageImages.length === 2 && (
              <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                {messageImages.map((img, i) => (
                  <div key={i} className={`relative group rounded-2xl overflow-hidden shadow-2xl ${isCinematic ? 'ring-4 ring-white/10' : 'border-4 border-white'} transform transition-transform hover:scale-105 ${i === 0 ? 'md:-rotate-3' : 'md:rotate-3 md:translate-y-8'} w-full md:w-1/2 max-w-sm`}>
                    <img src={img} alt="Special memory" className="w-full aspect-[4/5] object-cover" />
                    <a href={img} download={`memory-${i}.jpg`} className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                      <Download size={20} />
                    </a>
                  </div>
                ))}
              </div>
            )}

            {messageImages.length >= 3 && (
              <div className={`grid gap-4 ${messageImages.length === 3 ? 'grid-cols-2' : messageImages.length === 4 ? 'grid-cols-2' : 'grid-cols-6'}`}>
                {messageImages.map((img: string, i: number) => {
                  let spanClass = 'col-span-1';
                  if (messageImages.length === 3) {
                    spanClass = i === 0 ? 'col-span-2' : 'col-span-1';
                  } else if (messageImages.length === 4) {
                    spanClass = 'col-span-1';
                  } else if (messageImages.length === 5) {
                    spanClass = i < 2 ? 'col-span-3' : 'col-span-2';
                  }
                  
                  return (
                    <div key={i} className={`relative group rounded-xl overflow-hidden shadow-xl ${isCinematic ? 'ring-2 ring-white/10' : 'border-2 border-white'} ${spanClass} aspect-square`}>
                      <img src={img} alt="Special memory" className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110" />
                      <a href={img} download={`memory-${i}.jpg`} className="absolute bottom-3 right-3 bg-black/50 hover:bg-black/80 text-white p-2.5 rounded-full backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                        <Download size={18} />
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 1.5, ease: "easeOut" } }
          }}
          className={`mt-24 text-2xl text-center ${senderFont}`}
        >
          {content.experienceType === 'apology' ? 'I am so sorry,' :
           content.experienceType === 'anniversary' ? 'Forever yours,' :
           content.experienceType === 'proposal' ? 'Yours eternally,' :
           content.experienceType === 'birthday' ? 'Warmest wishes,' :
           content.experienceType === 'christmas' ? 'Merry Christmas & all my love,' :
           content.experienceType === 'just-because' ? 'Thinking of you,' :
           'With love,'} <br/> 
          <span className="text-3xl mt-2 block">{content.sender || "Me"}</span>
        </motion.div>

        {/* Viral Growth Loop CTA */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 1.5, ease: "easeOut", delay: 2 } }
          }}
          className={`mt-32 pt-16 border-t ${isCinematic ? 'border-white/10' : 'border-black/10'} w-full max-w-xl mx-auto flex flex-col items-center text-center`}
        >
          <p className={`text-sm tracking-[0.3em] uppercase mb-6 font-medium ${isCinematic ? 'text-white/40' : 'text-black/40'}`}>
            Make them smile too
          </p>
          <div className="relative inline-block group">
            <Link
              href="/"
              className={`inline-flex items-center justify-center px-8 py-4 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] transition-colors border ${
                isCinematic 
                  ? 'bg-transparent border-white text-white hover:bg-white hover:text-black' 
                  : 'bg-transparent border-[#4A0E1B] text-[#4A0E1B] hover:bg-[#4A0E1B] hover:text-[#FDFBF7]'
              }`}
            >
              CRAFT FOR YOUR PARTNER ALSO
            </Link>
            <div className={`absolute -bottom-6 right-0 text-xl md:text-2xl font-handwriting -rotate-6 opacity-90 group-hover:-rotate-12 transition-transform duration-300 ${isCinematic ? 'text-white/70' : 'text-[#8B5E66]'}`}>
              it's free...
            </div>
          </div>
        </motion.div>

      </motion.div>
    </main>
  );
}
