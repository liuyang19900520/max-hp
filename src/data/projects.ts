/**
 * Portfolio data source.
 *
 * To add a project, append an entry to the array below — the UI renders it
 * automatically and no component changes are needed. Put architecture
 * diagrams in public/ and set architectureImage to a path starting with "/".
 */

export interface Project {
  /** Unique identifier, used as the React key */
  id: string;
  category: 'Products' | 'AI Lab';
  /** Project name */
  title: string;
  /** One-line tagline */
  subtitle: string;
  /** Card blurb (clamped to two lines) */
  description: string;
  /** Full description shown in the detail modal */
  detailDescription: string;
  /** Tech stack; the card shows only the first three */
  techStack: string[];
  /** Key feature list */
  features: string[];
  /** Architecture diagram path, relative to public/; the section is hidden when omitted */
  architectureImage?: string;
  /** Live project URL */
  externalUrl?: string;
  /** Label of the modal's link button, defaults to "Visit Project" */
  ctaLabel?: string;
  /** Short label for a direct link in the Toolkit menu */
  toolkitLabel?: string;
  /** Card icon */
  emoji: string;
  /** App icon path relative to public/; replaces the emoji when set */
  iconImage?: string;
  /** Notable design decisions, optional */
  designDecisions?: string[];
}

export const projects: Project[] = [
  {
    id: 'starwell',
    category: 'AI Lab',
    title: 'Starwell',
    subtitle: 'An offline puzzle game that learns as it plays',
    description: 'A falling-block game for iPhone with an on-device learning agent.',
    detailDescription:
      'Play a round yourself or hand the controls to a small neural network. Starwell explores two questions: where should the next piece land, and which piece would you choose if you could?',
    techStack: ['iOS', 'Swift', 'Reinforcement learning'],
    features: [
      'Switch between manual play and the AI mid-game.',
      'Compare a trained model with a simple rule-based player.',
      'Train on your iPhone without a network connection.',
    ],
    externalUrl: 'https://github.com/liuyang19900520/TestTetris',
    ctaLabel: 'View on GitHub',
    iconImage: '/starwell-icon.png',
    emoji: '🧩',
  },
  {
    id: 'jev-lab',
    category: 'AI Lab',
    title: 'Super Mario Jev Lab',
    subtitle: 'Watch a tiny AI play a platformer from pixels',
    description: 'A browser demo of a local game agent that reads the screen.',
    detailDescription:
      'Watch a small neural network time its jumps by reading the pixels on screen. Switch to structured game data to see how the same level looks to an agent that knows exactly where the obstacles are.',
    techStack: ['Python', 'Pygame', 'Computer vision'],
    features: [
      'Run the demo directly in your browser.',
      'Compare pixel-based vision with structured game state.',
      'Inspect the inputs and decisions as the agent plays.',
    ],
    externalUrl: 'https://liuyang19900520.github.io/super-mario-jev-test/',
    ctaLabel: 'Try the demo',
    toolkitLabel: 'Live AI demo',
    iconImage: '/jev-icon.svg',
    emoji: '🎮',
  },
  {
    id: 'kage-loop',
    category: 'Products',
    title: 'Kage Loop',
    subtitle: 'A-B Repeat Video Player for iOS',
    description:
      'A minimalist iOS video player built for one thing: repeating a section of a video until you have got it. Ideal for shadowing, language learning and music transcription.',
    detailDescription:
      'Kage Loop is a minimalist video player built for one thing: repeating a section of a video until you have got it. It is perfect for shadowing practice, language learning, music transcription, or drilling any passage that needs repetition. Videos play straight from your photo library and are never copied or uploaded.',
    techStack: ['iOS', 'Swift', 'SwiftUI', 'AVFoundation'],
    features: [
      '🔁 A-B Repeat - Mark a start and an end point and playback loops between them until you cancel; both points show on the scrubber',
      '📝 Word Lists - Jot down words as you practice, one list per video, with on-device translations; your notes outlive your videos',
      '📂 Playlists - Group related videos and name them; episodes sort the way you read them (02 before 10)',
      '⏩ Playback Built for Practice - Speed 0.8x to 1.2x with natural pitch, tap to jump 3s, resume where you left off, audio on a locked screen',
      '🔒 Completely Private - No account, no network requests, no analytics, no ads',
    ],
    externalUrl: 'https://apps.apple.com/jp/app/kage-loop/id6806611473',
    ctaLabel: 'Download on the App Store',
    emoji: '🔁',
    iconImage: '/kage-loop-icon.png',
  },
  {
    id: 'arinoa',
    category: 'Products',
    title: 'Arinoa',
    subtitle: 'On-Device Beauty Camera for iPhone',
    description:
      'A real-time beauty camera that keeps image processing on your iPhone, with no account, ads, network connection, or data collection.',
    detailDescription:
      'Arinoa is a real-time beauty camera for iPhone. Camera effects are processed on device, and photos and videos stay under your control. The app works without an account or network connection and includes no ads or data collection.',
    techStack: ['iOS', 'Swift', 'SwiftUI', 'Metal', 'AVFoundation'],
    features: [
      '✨ Real-Time Beauty Effects - Preview looks as you capture photos and video',
      '📱 On-Device Processing - Camera effects run locally on iPhone',
      '🔒 Private by Design - No account, network connection, ads, or data collection',
      '🎥 Photo and Video Capture - Save captures directly to your photo library',
    ],
    externalUrl: 'https://github.com/liuyang19900520/arinoa',
    ctaLabel: 'View on GitHub',
    emoji: '📸',
    iconImage: '/arinoa-icon.png',
  },
  {
    id: 'anwu-face',
    category: 'AI Lab',
    title: 'Anwu Face',
    subtitle: 'Private Photo Curation Automation',
    description:
      'A scheduled workflow that uses face matching to find selected people in photo updates, archive matches, and send private notifications.',
    detailDescription:
      'Anwu Face is a personal photo curation workflow. It checks new photo updates on a schedule, uses face matching to find selected people, saves matching photos to organized cloud folders, and sends a private notification. It runs with GitHub Actions instead of a dedicated server.',
    techStack: ['Python', 'InsightFace', 'GitHub Actions', 'Google Drive', 'LINE'],
    features: [
      '🗓️ Scheduled Checks - Process new photo updates automatically',
      '🧠 Face Matching - Find photos that match selected reference images',
      '☁️ Organized Archive - Store matches in dated cloud folders',
      '🔔 Private Notifications - Get a message when new matches are ready',
      '⚙️ Serverless Workflow - Runs on GitHub Actions without a dedicated server',
    ],
    emoji: '🖼️',
  },
  {
    id: 'mvb-kings',
    category: 'Products',
    title: 'MVB&Kings',
    subtitle: 'NBA scores, player stats and friendly competition',
    description: 'Follow NBA games and compare picks with friends.',
    detailDescription:
      'Check the NBA schedule, pick a lineup before tipoff and follow your players as the game unfolds. Once the final scores are in, compare results with friends.',
    techStack: ['React', 'Taro', 'Supabase', 'TypeScript'],
    features: [
      'Browse game schedules, live scores and box scores.',
      'Pick players for upcoming games.',
      'Review past games and compare standings.',
    ],
    externalUrl: 'https://nbagames.liuyang19900520.com/',
    ctaLabel: 'Open MVB&Kings',
    toolkitLabel: 'NBA games and stats',
    iconImage: '/nba-icon.png',
    emoji: '🏀',
  },
  {
    id: 'runmu',
    category: 'Products',
    title: 'Runmu · 润木',
    subtitle: 'A personal research tool for long-term investing',
    description: 'A private tool for comparing companies over time.',
    detailDescription:
      'I built Runmu to compare companies using the same rules each time. It brings cash flow and dividend history together in a report I can revisit as new figures come in.',
    techStack: ['Python', 'JSON'],
    features: [
      'Compare cash flow and dividends over time.',
      'Reproduce past results using the same inputs and rules.',
    ],
    emoji: '🌱',
  },
  {
    id: 'words-maker',
    category: 'Products',
    title: 'WordsMaker',
    subtitle: 'Automated Vocabulary Extraction Tool',
    description:
      'An automated English vocabulary extraction tool for learners who read academic papers or textbooks. Upload a PDF, specify a page range, and get new words imported to your study list.',
    detailDescription:
      'WordsMaker is designed for English learners who regularly read academic papers or textbooks. Upload a PDF, specify a page range, and the system automatically: OCRs each page using Google Vision API, processes the extracted text with NLP (spaCy for named-entity recognition, NLTK for POS-tagging and lemmatization) to extract meaningful vocabulary — filtering stopwords, punctuation, and proper nouns, stores word frequencies in DynamoDB building a personal frequency corpus over time, and deduplicates against your existing Eudic study list importing only new words — so you never add duplicates.',
    techStack: [
      'Next.js',
      'Python',
      'AWS Lambda',
      'DynamoDB',
      'Google Vision API',
      'Terraform',
      'GitHub Actions',
    ],
    features: [
      '📄 PDF OCR Processing - Upload PDFs and OCR each page via Google Vision API',
      '🧠 NLP Vocabulary Extraction - spaCy NER + NLTK POS-tagging & lemmatization for meaningful words',
      '📊 Personal Frequency Corpus - DynamoDB-backed word frequency tracking over time',
      '🔄 Eudic Deduplication - Auto-dedup against your study list, import only new words',
      '☁️ Serverless Architecture - Lambda + Function URL keeps costs near zero',
      '🏗️ Infrastructure as Code - Terraform with S3 state, fully automated CI/CD',
    ],
    architectureImage: '/words-marker-architecture.png',
    externalUrl: 'https://github.com/liuyang19900520/WordsMaker',
    ctaLabel: 'View on GitHub',
    iconImage: '/words-maker-icon.png',
    emoji: '📚',
    designDecisions: [
      'Serverless-first: Lambda + Function URL keeps costs near zero at low usage',
      'Monorepo with separate frontend/backend/infra concerns',
      'Infrastructure-as-Code via Terraform with state in S3',
      'Secrets managed in AWS Secrets Manager, never in source code',
      'CI/CD fully automated: GitHub Actions for backend (Docker → ECR → Lambda), Amplify for frontend',
    ],
  },
];
