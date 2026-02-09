console.log("X Sentiment Analysis: Content script loaded.");

(async () => {
  // Check for the new API standard (self.LanguageModel) or fallback to window.ai (legacy)
  const LanguageModel = self.LanguageModel || (window.ai && window.ai.languageModel);

  if (!LanguageModel) {
    console.warn("X Sentiment Analysis: LanguageModel API not found. Please enable Prompt API flags.");
    return;
  }

  const availability = await LanguageModel.availability();
  if (availability === 'no') {
    console.warn("X Sentiment Analysis: AI model not available (status: " + availability + ").");
    return;
  }

  console.log("X Sentiment Analysis: AI model available (status: " + availability + ").");
  
  let session;
  try {
    session = await LanguageModel.create({
      systemPrompt: "You are a sentiment analyzer. I will provide a text from a social media post. Analyze the sentiment and respond with exactly one word: POSITIVE, NEGATIVE, or NEUTRAL."
    });
    console.log("X Sentiment Analysis: AI Session created.");
  } catch (e) {
    console.error("X Sentiment Analysis: Failed to create session", e);
    return;
  }

  const processedTweets = new WeakSet();

  const processTweet = async (tweetElement) => {
    if (processedTweets.has(tweetElement)) return;
    processedTweets.add(tweetElement);

    const textElement = tweetElement.querySelector('[data-testid="tweetText"]');
    if (!textElement) return;

    const text = textElement.innerText;
    if (!text) return;

    try {
      // Prepend instructions if systemPrompt is not fully supported or to reinforce it
      const promptText = `Analyze the sentiment of this text. Respond ONLY with POSITIVE, NEGATIVE, or NEUTRAL.\n\nText: "${text}"`;
      const result = await session.prompt(promptText);
      const sentiment = result.trim().toUpperCase();
      
      console.log(`[Analysis] Sentiment: ${sentiment} | Text: "${text.substring(0, 30)}..."`);

      if (sentiment.includes("NEGATIVE")) {
        tweetElement.classList.add('negative-tweet');
        // Add a title attribute to show why it's faded
        tweetElement.title = "Computed Sentiment: NEGATIVE";
      }
    } catch (error) {
      console.error("Analysis failed", error);
    }
  };

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.tagName === 'ARTICLE') {
            processTweet(node);
          }
          // Also check for articles inside the added node (e.g. when a container is added)
          const tweets = node.querySelectorAll('article');
          tweets.forEach(processTweet);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
  
  // Process existing tweets
  document.querySelectorAll('article').forEach(processTweet);

})();
