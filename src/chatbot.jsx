
import React, { useEffect, useRef, useState } from 'react';
import items from './data/items';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi there! 👋 Welcome to A Friend in Need! I'm happy to help you. Ask me anything about our platform or just say hello! 💚"
    }
  ]);

  const messagesEndRef = useRef(null);

  // Suggested questions
  const suggestedQuestions = [
    'What is A Friend in Need?',
    'How does this platform work?',
    'What items are available?',
    'How can I share an item?',
    'How do I contact an owner?',
    'Is this platform free?',
    'What are the item categories?',

  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, isOpen]);

  // Normalize user questions and common typing variations
  const normalizeQuestion = (text) => {
    const replacements = {
      ur: 'your',
      u: 'you',
      wht: 'what',
      wat: 'what',
      hw: 'how',
      wrk: 'work',
      plz: 'please',
      pls: 'please',
      abt: 'about',
      cycle: 'bicycle',
      bike: 'bicycle',
      enna: 'what',
      iruka: 'available',
      ph: 'phone',
      num: 'number',
      thx: 'thanks',
      tq: 'thanks'
    };

    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .map(word => replacements[word] || word)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  };

  // Website FAQ knowledge
  const knowledge = [
    {
      id: 'about',
      keywords: [
        'what is a friend in need',
        'what is this app',
        'what is this website',
        'what is this platform',
        'about this app',
        'about this website',
        'about your platform',
        'tell me about the platform',
        'explain your platform',
        'what do you do',
        'what is this project',
        'purpose of this app',
        'why this website',
        'friend in need'
      ],
      answer:
        "A Friend in Need is a community-based item-sharing platform. It connects people who have useful items to share with people who need them. Our motto is: Share More. Waste Less. 💚"
    },
    {
      id: 'working',
      keywords: [
        'how your platform works',
        'how does your platform work',
        'how this platform works',
        'how this website works',
        'how your website works',
        'how does this app work',
        'how this app working',
        'how website working',
        'how platform working',
        'how platform work',
        'explain how it works',
        'how it works',
        'working process',
        'platform workflow',
        'website workflow',
        'how can i use this website',
        'how to use this platform',
        'how to use this app',
        'how do i start'
      ],
      answer:
        "A Friend in Need works through a simple sharing process. First, an owner lists an item with its details. Other people browse the available items. When someone is interested, they open the item details and select Contact Owner. The owner and interested person then communicate directly about sharing arrangements. 💚"
    },
    {
      id: 'purpose',
      keywords: [
        'purpose',
        'main purpose',
        'main aim',
        'main objective',
        'goal of the platform',
        'why this platform',
        'why did you create this',
        'what problem does it solve',
        'social impact',
        'benefits of this app',
        'benefits of this website'
      ],
      answer:
        "The main purpose is to encourage people to share useful items instead of wasting them. It helps people within communities access useful resources and promotes reuse, kindness and cooperation."
    },
    {
      id: 'share',
      keywords: [
        'how to share',
        'how can i share',
        'how do i share',
        'how to give an item',
        'how can i give my things',
        'give my item',
        'donate an item',
        'post an item',
        'add an item',
        'upload an item',
        'list an item',
        'put my item',
        'share my things',
        'sell my item',
        'create a listing',
        'add my product'
      ],
      answer:
        "To share an item, visit the Share an Item section. Enter the item details, add its photograph if available, describe its condition and location, and submit the listing. Other community members can then discover your item."
    },
    {
      id: 'browse',
      keywords: [
        'how to browse',
        'how to find items',
        'where can i find items',
        'show available items',
        'browse items',
        'search items',
        'look for items',
        'find something',
        'need an item',
        'i need something',
        'want an item',
        'looking for an item',
        'what can i get',
        'what is available'
      ],
      answer:
        "Visit the Browse Items section to explore available listings. You can view item names, categories, descriptions, conditions, locations and owner information."
    },
    {
      id: 'contact',
      keywords: [
        'how to contact owner',
        'how can i contact owner',
        'how do i contact owner',
        'owner contact details',
        'owner phone number',
        'owner number',
        'how to see phone number',
        'where is owner number',
        'how to call owner',
        'contact details',
        'get owner details',
        'reach the owner',
        'talk to owner',
        'call the owner',
        'how to get contact'
      ],
      answer:
        "Open an item by clicking I'm Interested. Then select Contact Owner to reveal the available contact information. If the owner has provided a phone number, you can use the Call Owner option."
    },
    {
      id: 'categories',
      keywords: [
        'what categories',
        'item categories',
        'types of items',
        'which items can be shared',
        'what things can i share',
        'what products',
        'categories available',
        'list of categories',
        'what kind of items',
        'what items are accepted'
      ],
      answer:
        "The current sample categories are Vehicles, Books & Education, Furniture, Clothing, Electronics, and Sports & Fitness."
    },
    {
      id: 'free',
      keywords: [
        'is this platform free',
        'is the platform free',
        'is platform free',
        'is this website free',
        'is this app free',
        'is the app free',
        'is the website free',
        'is it free',
        'is it free to use',
        'is this free to use',
        'is sharing free',
        'is item sharing free',
        'free of cost',
        'free to use',
        'any charges',
        'are there any charges',
        'do i need to pay',
        'do i have to pay',
        'should i pay',
        'payment',
        'price',
        'cost of item',
        'money required',
        'how much does it cost',
        'any fee',
        'membership fee',
        'subscription fee'
      ],
      answer:
        "A Friend in Need is designed to encourage community sharing. However, the available project information does not confirm a specific pricing or payment policy. Please check with the platform owner for confirmation. 💚"
    },
    {
      id: 'delivery',
      keywords: [
        'delivery',
        'home delivery',
        'do you deliver',
        'will you deliver',
        'shipping',
        'pickup',
        'pick up item',
        'collect item',
        'how to collect',
        'how can i receive item',
        'how to get the item'
      ],
      answer:
        "Delivery and pickup arrangements are not documented in the available project information. The owner and interested person can communicate directly to discuss sharing arrangements."
    },
    {
      id: 'approval',
      keywords: [
        'admin approval',
        'admin permission',
        'who approves',
        'approval process',
        'need permission',
        'is admin involved',
        'admin role',
        'who manages requests'
      ],
      answer:
        "The current sharing workflow uses direct communication between the item owner and the interested person. An admin approval process has not been established in the available project information."
    },
    {
      id: 'condition',
      keywords: [
        'item condition',
        'product condition',
        'quality of items',
        'good condition',
        'used items',
        'old items',
        'quality check',
        'is item checked',
        'item quality'
      ],
      answer:
        "Each listing can display its condition, such as Good condition or Gently used. The platform displays the information supplied by the owner; an independent quality guarantee is not documented."
    },
    {
      id: 'community',
      keywords: [
        'community',
        'environment',
        'reduce waste',
        'reuse',
        'recycling',
        'help people',
        'social responsibility',
        'community benefit',
        'why sharing matters',
        'how does this help society'
      ],
      answer:
        "A Friend in Need encourages reuse, reduces unnecessary waste, helps people within communities, and promotes a culture of kindness and cooperation. 💚"
    }
  ];

  // Friendly everyday conversations
  const generalResponses = [
    {
      keywords: [
        'how are you',
        'how are you doing',
        'how is it going'
      ],
      answer:
        "I'm doing great, thank you for asking! 😊 I'm always happy to chat with you. How are you doing today?"
    },
    {
      keywords: [
        'what is your name',
        'whats your name',
        'who are you',
        'your name'
      ],
      answer:
        "I'm your friendly virtual assistant from A Friend in Need! 💚 You can ask me about our platform, available items, or just have a friendly chat."
    },
    {
      keywords: [
        'what can i ask you',
        'what can you do',
        'how can you help me',
        'can you help me',
        'what do you know'
      ],
      answer:
        "Of course! 😊 I can help you understand A Friend in Need, find available items, learn how to share something, contact an owner, and understand how our platform works."
    },
    {
      keywords: ['good morning', 'morning'],
      answer:
        "Good morning! ☀️ Hope you have a wonderful day ahead. What can I help you with today? 💚"
    },
    {
      keywords: ['good afternoon', 'afternoon'],
      answer:
        "Good afternoon! 😊 Hope your day is going well. What would you like to know?"
    },
    {
      keywords: ['good evening', 'evening'],
      answer:
        "Good evening! 🌆 Nice to see you here. How can I help you today?"
    },
    {
      keywords: ['good night', 'gn'],
      answer:
        "Good night! 🌙 Sleep well and take care. See you again soon! 💚"
    },
    {
      keywords: [
        'thank you',
        'thanks',
        'thankyou',
        'thank u',
        'tq',
        'thx'
      ],
      answer:
        "You're most welcome! 🥰 Happy to help. Remember: Share More. Waste Less. 💚"
    },
    {
      keywords: [
        'you are welcome',
        'okay thanks',
        'ok thanks',
        'okay',
        'ok'
      ],
      answer:
        "Alright! 😊 Let me know if you need anything else. I'm here to help! 💚"
    },
    {
      keywords: [
        'bye bye',
        'goodbye',
        'bye',
        'see you later',
        'see you',
        'talk to you later',
        'gotta go',
        'i am leaving',
        'i have to go',
        'poitu varen',
        'poitu varren'
      ],
      answer:
        "Bye bye! 👋 It was lovely chatting with you. Take care, and remember to share a little kindness every day! 💚"
    },
    {
      keywords: [
        'i am happy',
        'im happy',
        'feeling happy',
        'happy today'
      ],
      answer:
        "That's wonderful! 😄 Keep smiling and spreading those positive vibes. A little happiness makes a big difference! 💚"
    },
    {
      keywords: [
        'i am sad',
        'im sad',
        'feeling sad',
        'sad today'
      ],
      answer:
        "I'm sorry you're feeling that way. 💚 I hope things get better soon. Take a little time for yourself, and remember that it's okay to have difficult days."
    },
    {
      keywords: [
        'tell me something about yourself',
        'about yourself',
        'introduce yourself'
      ],
      answer:
        "I'm a friendly, built-in chatbot for A Friend in Need. I help visitors understand the website, discover listed items, and learn how to connect with item owners. I'm here to make your experience easier! 😊"
    },
    {
      keywords: [
        'are you a robot',
        'are you real',
        'are you human',
        'are you an ai'
      ],
      answer:
        "I'm a virtual chatbot built into A Friend in Need! 🤖 I use prepared questions and answers to help visitors with information about the platform."
    }
  ];

  // Check for whole-word phrase matches
  const hasPhrase = (question, phrase) => {
    return ` ${question} `.includes(` ${phrase} `);
  };

  // Search item listings
  const findItemAnswer = (question) => {
    const q = normalizeQuestion(question);

    const itemAliases = {
      'mountain bicycle': ['bicycle', 'cycle', 'bike'],
      'engineering textbooks': [
        'book',
        'books',
        'textbook',
        'textbooks'
      ],
      'study table': ['table', 'study table'],
      'school backpack': ['bag', 'backpack', 'school bag'],
      'bluetooth speaker': ['speaker', 'bluetooth speaker'],
      football: ['football', 'ball']
    };

    const itemIntent = [
      'what items',
      'available items',
      'which items',
      'show items',
      'item list',
      'what do you have',
      'find item',
      'looking for',
      'need a'
    ];

    const hasItemIntent = itemIntent.some(phrase =>
      q.includes(normalizeQuestion(phrase))
    );

    const matchedItem = items.find(item => {
      const name = normalizeQuestion(item.name);
      const aliases = itemAliases[name] || [name];

      return aliases.some(alias =>
        hasPhrase(q, normalizeQuestion(alias))
      );
    });

    if (matchedItem) {
      return `Yes! We currently have ${matchedItem.name} listed under ${matchedItem.category}. Condition: ${matchedItem.condition}. Location: ${matchedItem.location}. Owner: ${matchedItem.owner}.`;
    }

    if (hasItemIntent) {
      return `Here are the currently listed items: ${items.map(item => item.name).join(', ')}. 💚`;
    }

    return null;
  };

  // Match a question against a list of keywords
  const matchKeywordList = (question, keywords) => {
    return keywords.some(keyword => {
      const normalized = normalizeQuestion(keyword);
      return hasPhrase(question, normalized);
    });
  };

  // Get chatbot response
  const getAnswer = (question) => {
    const q = normalizeQuestion(question);

    if (!q) {
      return "Please type a question and I'll be happy to help! 😊";
    }

    // Greetings
    if (/^(hi|hello|hey|hii|hai|vanakkam)$/.test(q)) {
      return "Hey there! 👋 So nice to see you! How can I help you today? 💚";
    }

    // Friendly everyday conversation
    for (const entry of generalResponses) {
      if (matchKeywordList(q, entry.keywords)) {
        return entry.answer;
      }
    }

    // Website FAQ matching: choose the strongest phrase match
    let bestMatch = null;
    let bestLength = 0;

    for (const entry of knowledge) {
      for (const keyword of entry.keywords) {
        const normalizedKeyword = normalizeQuestion(keyword);

        if (
          hasPhrase(q, normalizedKeyword) &&
          normalizedKeyword.length > bestLength
        ) {
          bestMatch = entry;
          bestLength = normalizedKeyword.length;
        }
      }
    }

    if (bestMatch) {
      return bestMatch.answer;
    }

    // Item search
    const itemAnswer = findItemAnswer(question);

    if (itemAnswer) {
      return itemAnswer;
    }

    // Handle simple item/category requests
    if (
      q.includes('items') ||
      q.includes('available') ||
      q.includes('enna items')
    ) {
      return `Here are the currently listed items: ${items.map(item => item.name).join(', ')}. 💚`;
    }

    return "This is out of my memory.";
  };

  // Send a typed or suggested question
  const askQuestion = (question) => {
    const userMessage = question.trim();

    if (!userMessage) return;

    const botAnswer = getAnswer(userMessage);

    setMessages(prev => [
      ...prev,
      { sender: 'user', text: userMessage },
      { sender: 'bot', text: botAnswer }
    ]);

    setInput('');
  };

  const sendMessage = (e) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <div className="chatbot-widget">

      {!isOpen && (
        <button
          type="button"
          className="chatbot-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
        >
          💬
        </button>
      )}

      {isOpen && (
        <section
          className="chatbot-window"
          aria-label="Chat with A Friend in Need"
        >
          <header className="chatbot-header">
            <div>
              <h3>A Friend in Need</h3>
              <p>Your friendly helper 💚</p>
            </div>

            <button
              type="button"
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </header>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chatbot-message ${message.sender}`}
              >
                {message.text}
              </div>
            ))}

            <div className="chatbot-suggestions">
              <p className="suggestion-heading">
                💡 Questions you can ask
              </p>

              <div className="suggestion-list">
                {suggestedQuestions.map((question, index) => (
                  <button
                    type="button"
                    className="suggestion-button"
                    key={index}
                    onClick={() => askQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div ref={messagesEndRef} />
          </div>

          <form
            className="chatbot-input"
            onSubmit={sendMessage}
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message..."
              aria-label="Type your message"
            />

            <button
              type="submit"
              disabled={!input.trim()}
            >
              Send
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

export default Chatbot;
