import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { word } = await request.json();

    if (!word || typeof word !== "string" || word.trim() === "") {
      return NextResponse.json(
        { error: "A valid word is required" },
        { status: 400 }
      );
    }

    const cleanWord = word.trim().toLowerCase();

    // Fetch etymology data from Wiktionary API (Public & Unauthenticated)
    const wiktionaryUrl = `https://en.wiktionary.org/w/api.php?action=query&prop=extracts&titles=${encodeURIComponent(cleanWord)}&format=json&explaintext=1`;
    
    // Set up a 10-second timeout for the fetch request
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const apiResponse = await fetch(wiktionaryUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!apiResponse.ok) {
      throw new Error(`Wiktionary API returned status ${apiResponse.status}`);
    }

    const apiData = await apiResponse.json();
    const pages = apiData?.query?.pages;
    if (!pages) {
      throw new Error("Invalid response from Wiktionary API");
    }

    const pageId = Object.keys(pages)[0];
    if (pageId === "-1") {
      // Word not found in Wiktionary
      return NextResponse.json({
        hasArabicRoot: false,
        originalWord: word,
        arabicRoot: "",
        rootMeaning: "",
        etymologyChain: [],
        nonArabicOrigin: `The word "${word}" was not found in the Wiktionary database.`
      });
    }

    const extract = pages[pageId].extract || "";

    // 1. Extract English Section
    const englishSectionMatch = extract.match(/== English ==\s*\n([\s\S]*?)(?=\n== [A-Z]|$)/);
    const englishText = englishSectionMatch ? englishSectionMatch[1] : extract;

    // 2. Extract Etymology Section
    const etymologyMatch = englishText.match(/(?:=== Etymology ===|=== Etymology 1 ===|=== Etymology 2 ===)\s*\n([\s\S]*?)(?=\n===|\n==|$)/);
    const etymologyText = etymologyMatch ? etymologyMatch[1].trim() : "";

    // Fallback: If no explicit etymology section, use the first 400 characters of the English section
    const etymologyToAnalyze = etymologyText || englishText.substring(0, 400);

    // 3. Determine if it has an Arabic root (case-insensitive test for arabic, arab, arabian, arabia)
    const hasArabicRoot = /\b(arabic|arab|arabian|arabia)\b/i.test(etymologyToAnalyze);

    let arabicRoot = "";
    let rootMeaning = "";
    let etymologyChain: string[] = [];
    let nonArabicOrigin = "";

    // Extract Arabic script characters (\u0600 to \u06FF matches the Arabic Unicode block)
    const arabicScriptRegex = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g;
    const arabicScriptMatches = etymologyToAnalyze.match(arabicScriptRegex);

    if (hasArabicRoot) {
      // Find the Arabic root script
      if (arabicScriptMatches && arabicScriptMatches.length > 0) {
        // Usually, the root is the last Arabic text mentioned in the etymology (earliest origin)
        const script = arabicScriptMatches[arabicScriptMatches.length - 1];
        
        // Try to extract transliteration which often follows in parentheses: script (transliteration)
        const escapeScript = script.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const transRegex = new RegExp(`${escapeScript}\\s*\\(([^)]+)\\)`, 'i');
        const transMatch = etymologyToAnalyze.match(transRegex);

        let translit = "";
        if (transMatch) {
          const contents = transMatch[1].split(",");
          translit = contents[0].trim().replace(/[“’”"']/g, ""); // First part is usually the transliteration
          
          // Try to extract the meaning inside the parentheses (usually has quotes)
          const meaningMatch = transMatch[1].match(/[“"']([^”"']+)[”"']/);
          if (meaningMatch) {
            rootMeaning = meaningMatch[1];
          }
        }

        // Clean up meaning if not found yet by looking for quotes near the script or transliteration
        if (!rootMeaning) {
          const quoteRegex = new RegExp(`(?:${escapeScript}|${translit})[^“"']*?[“"']([^”"']+)[”"']`, 'i');
          const quoteMatch = etymologyToAnalyze.match(quoteRegex);
          if (quoteMatch) {
            rootMeaning = quoteMatch[1];
          }
        }

        arabicRoot = translit ? `${script} (${translit})` : script;
      } else {
        // Fallback if no script is written but mentions Arabic
        const fallbackMatch = etymologyToAnalyze.match(/arabic\s+([a-zA-Z\-]+)/i);
        arabicRoot = fallbackMatch ? `*${fallbackMatch[1]}*` : "Arabic origin";
      }

      if (!rootMeaning) {
        rootMeaning = "Conveys etymological context originating from historical Arabic roots.";
      }
    } else {
      // Find alternate origin (non-Arabic)
      // Extract the first sentence of the etymology text
      const firstSentence = etymologyToAnalyze.split(/[.!?]\s/)[0] || "";
      nonArabicOrigin = firstSentence 
        ? `${firstSentence.trim()}.` 
        : `This word has roots tracing back to non-Arabic origins.`;
    }

    // 4. Generate Etymology Chain
    // Split the text into parts based on etymology transition words
    const segments = etymologyToAnalyze.split(/\b(?:from|borrowed\s+from|via|derived\s+from|cognate\s+with)\b/gi);
    
    for (let i = 1; i < segments.length; i++) {
      const rawSegment = segments[i].trim();
      if (!rawSegment) continue;

      // Extract up to the first punctuation or conjunction
      const cleanSegment = rawSegment.split(/[;.\n]|\band\b|\bor\b/gi)[0].trim();
      
      // Match Language and Word (e.g. "Middle French algebre", "Arabic اَلْجَبْر")
      const match = cleanSegment.match(/^([A-Z][a-zA-Z\s\-]+)\s+([^\s]+(?:[\s\u0600-\u06FF]+)?(?:\([^)]+\))?)/);
      if (match) {
        const language = match[1].trim();
        let term = match[2].trim();
        
        // Remove trailing commas, quotes, etc.
        term = term.replace(/[,;“’”"']/g, "").trim();
        
        // Avoid duplicate languages in the chain
        if (!etymologyChain.some(item => item.startsWith(`${language}:`))) {
          etymologyChain.push(`${language}: ${term}`);
        }
      }
    }

    // Prepend/Append target word
    if (etymologyChain.length > 0) {
      // Reverse to show Ancient -> Modern progression
      etymologyChain.reverse();
      
      // Capitalize the original word for display
      const capWord = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      etymologyChain.push(`English: ${capWord}`);
    } else {
      // If we couldn't parse a structured chain, construct a simple fallback chain
      const capWord = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      if (hasArabicRoot) {
        const scriptOnly = arabicRoot.split(' ')[0];
        etymologyChain = [`Arabic: ${scriptOnly}`, `English: ${capWord}`];
      } else {
        // Try parsing any capitalized language word in the etymology sentence
        const fallbackLangMatch = etymologyToAnalyze.match(/\b(Latin|French|Greek|Germanic|Dutch|Sanskrit|Persian|Spanish)\b/);
        if (fallbackLangMatch) {
          etymologyChain = [`${fallbackLangMatch[1]}: origin`, `English: ${capWord}`];
        } else {
          etymologyChain = [`English: ${capWord}`];
        }
      }
    }

    return NextResponse.json({
      hasArabicRoot,
      originalWord: word,
      arabicRoot,
      rootMeaning,
      etymologyChain,
      nonArabicOrigin
    });

  } catch (error: any) {
    console.error("Etymology API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze the word" },
      { status: 500 }
    );
  }
}
