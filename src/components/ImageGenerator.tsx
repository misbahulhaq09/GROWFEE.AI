import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Image as ImageIcon, Loader2, Download, MessageCircle } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateImage = async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: [{ text: prompt }],
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          },
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error("Image generation error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-demo" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            AI <span className="text-gradient">Visual Magic</span>
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Experience the power of our AI. Generate custom brand visuals instantly using Nano Banana 2 technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="glass p-8 rounded-[2rem]"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="text-accent" />
              <h3 className="text-xl font-bold">Image Generator</h3>
            </div>
            
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to create (e.g., 'A futuristic digital agency office with purple neon lights')..."
              className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-primary transition-colors mb-6 resize-none"
            />
            
            <button
              onClick={generateImage}
              disabled={isLoading || !prompt.trim()}
              className="w-full py-4 rounded-xl bg-gradient-brand font-bold flex items-center justify-center gap-2 glow-purple disabled:opacity-50 transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <ImageIcon size={20} />
                  Generate Visual
                </>
              )}
            </button>

            <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
              <p className="text-xs text-white/60 flex items-center gap-2">
                <MessageCircle size={14} className="text-accent" />
                Want custom AI tools for your business? Contact us on WhatsApp.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="aspect-square glass rounded-[2rem] flex items-center justify-center overflow-hidden relative group"
          >
            {image ? (
              <>
                <img src={image} alt="AI Generated" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = image;
                      link.download = 'growfee-ai-visual.png';
                      link.click();
                    }}
                    className="p-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 transition-all"
                  >
                    <Download size={24} />
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center p-8">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10">
                  <ImageIcon size={32} className="text-white/20" />
                </div>
                <p className="text-white/40 text-sm">Your generated visual will appear here</p>
              </div>
            )}
            
            {isLoading && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm font-medium animate-pulse">Creating Magic...</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
