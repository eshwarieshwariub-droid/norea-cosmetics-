// client/src/pages/QuizView.jsx
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import './QuizView.css';

const QUIZ_STEPS = [
  {
    id: 'postCleanse',
    question: '1. How does your skin usually feel 15 minutes after cleansing?',
    options: [
      { id: 'dry', label: 'Tight, dry, or flaky' },
      { id: 'normal', label: 'Comfortable and balanced' },
      { id: 'oily', label: 'Oily again quickly across most of my face' },
      { id: 'combination', label: 'Oily in some areas (T-zone) and normal or dry in others' },
    ],
  },
  {
    id: 'primaryConcern',
    question: '2. What is your main skin goal right now?',
    options: [
      { id: 'dryness', label: 'Relieving post-wash tightness and dryness' },
      { id: 'sensitivity', label: 'Keeping easily irritated skin calm and comfortable' },
      { id: 'oil-balance', label: 'Gentle daily cleansing without stripping' },
      { id: 'simplicity', label: 'Building a simple, reliable everyday routine' },
    ],
  },
  {
    id: 'sensitivity',
    question: '3. How does your skin react to new skincare products?',
    options: [
      { id: 'high', label: 'Easily stings, flushes, or feels reactive' },
      { id: 'moderate', label: 'Occasionally sensitive if products are too harsh' },
      { id: 'low', label: 'Rarely reacts—generally resilient' },
    ],
  },
  {
    id: 'cleansingFreq',
    question: '4. How often do you cleanse your face each day?',
    options: [
      { id: 'twice', label: 'Twice daily (morning and evening)' },
      { id: 'once-pm', label: 'Once a day, usually in the evening' },
      { id: 'irregular', label: 'Whenever I remember or after going outdoors' },
    ],
  },
  {
    id: 'currentRoutine',
    question: '5. What does your current daily routine look like?',
    options: [
      { id: 'none', label: 'No consistent routine yet' },
      { id: 'cleanser-only', label: 'Just a cleanser' },
      { id: 'basic-three', label: 'Cleanser + moisturiser (and/or sunscreen)' },
      { id: 'multi-step', label: 'Several targeted steps' },
    ],
  },
  {
    id: 'preferences',
    question: '6. Any ingredient preferences or known sensitivities? (Optional)',
    subtitle:
      'Note any ingredients you prefer to avoid so we can remind you to verify the INCI list. Please do not enter private medical records.',
    isTextInput: true,
    placeholder: 'e.g., fragrance-free, essential oils, specific extracts...',
  },
];

export default function QuizView({ onSelectProduct, onAddToBag }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const featuredCleanser = PRODUCTS[0];
  const currentStep = QUIZ_STEPS[stepIndex];
  const totalSteps = QUIZ_STEPS.length;
  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100);

  const selectedOption = answers[currentStep.id];
  const canProceed = currentStep.isTextInput ? true : Boolean(selectedOption);

  const handleSelectOption = (optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [currentStep.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (!canProceed) return;
    if (stepIndex < totalSteps - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const handlePrevious = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setNotes('');
    setStepIndex(0);
    setIsSubmitted(false);
  };

  const getProfileTitle = () => {
    const feel = answers.postCleanse;
    if (feel === 'dry') return 'Dry or tightness-prone skin';
    if (feel === 'oily') return 'Oily or shine-prone skin';
    if (feel === 'combination') return 'Combination skin';
    return 'Normal-leaning skin';
  };

  return (
    <div className="norie-quiz-page">
      {/* Top Page Heading */}
      <div>
        <span className="norie-kicker">ROUTINE FINDER • NON-DIAGNOSTIC GUIDE</span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1F2421] mt-1">Find My Routine</h1>
        <p className="text-xs sm:text-sm text-[#525C57] mt-2 max-w-2xl">
          A short product-discovery guide—not a medical diagnosis. No email or account required.
        </p>
      </div>

      {!isSubmitted ? (
        <section className="norie-quiz-card">
          {/* Step Progress Header */}
          <div>
            <div className="norie-quiz-meta-row">
              <span>
                Step {stepIndex + 1} of {totalSteps}
              </span>
              <span className="norie-quiz-percent">{progressPercent}%</span>
            </div>
            <div className="norie-quiz-progress-track">
              <div
                className="norie-quiz-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question Title */}
          <div className="space-y-2">
            <h2 className="norie-quiz-question">{currentStep.question}</h2>
            {currentStep.subtitle && (
              <p className="text-xs sm:text-sm text-[#78C2D4] leading-relaxed">
                {currentStep.subtitle}
              </p>
            )}
          </div>

          {/* Options or Optional Input */}
          {currentStep.isTextInput ? (
            <div>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={currentStep.placeholder}
                className="norie-quiz-input"
              />
            </div>
          ) : (
            <div className="norie-quiz-options" role="radiogroup">
              {currentStep.options.map((opt) => {
                const isSelected = selectedOption === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`norie-quiz-option ${isSelected ? 'is-selected' : ''}`}
                  >
                    <span>{opt.label}</span>
                    <span className="norie-quiz-check-circle">
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Previous & Next / Submit Controls */}
          <div className="norie-quiz-footer">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={stepIndex === 0}
              className="norie-quiz-prev-btn"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canProceed}
              className="norie-quiz-next-btn"
            >
              <span>{stepIndex === totalSteps - 1 ? 'See Suggested Routine' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      ) : (
        /* RESULTS CARD */
        <section className="norie-quiz-card">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#4ECBA5]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Suggested Starting Care</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#F7F5EF] leading-tight">
              Tailored for {getProfileTitle()}
            </h2>
            <p className="text-xs sm:text-sm text-[#78C2D4] leading-relaxed">
              A restrained daily routine centered on a mild pH 5.5 cleanser keeps your skin
              comfortable without unnecessary steps. Always check the full INCI list and patch test
              before introducing any new skincare essential.
            </p>
          </div>

          {notes.trim() && (
            <div className="norie-result-note-box">
              <strong className="text-[#4ECBA5]">Your noted preference:</strong> &ldquo;{notes.trim()}
              &rdquo; — please review the full INCI list on the product page before purchasing.
            </div>
          )}

          <div className="norie-result-routine-box">
            <span className="norie-result-routine-kicker">SIMPLE SUGGESTED AM / PM ROUTINE</span>
            <p className="norie-result-step-text">
              <strong className="text-[#4ECBA5]">Step 1 (Cleanse):</strong> Wash gently for 30–45
              seconds with <strong>Noryae Oat Cleanser</strong> (pH 5.5).
            </p>
            <p className="norie-result-step-text">
              <strong className="text-[#4ECBA5]">Step 2 (Hydrate &amp; Protect):</strong> Follow
              with your preferred plain moisturiser, plus broad-spectrum sunscreen every morning.
            </p>
          </div>

          <p className="text-xs text-[#F7F5EF]/85 leading-relaxed">
            <strong className="text-[#F7F5EF]">Good to know:</strong> This routine finder is a
            general skincare guide and does not diagnose skin conditions. Noryae currently offers
            one product—the <strong>Noryae Oat Cleanser</strong>—so moisturiser and sunscreen
            steps are general daily care suggestions you can pair with products you already trust.
          </p>

          <div className="norie-result-actions">
            <button
              type="button"
              onClick={() => onSelectProduct && onSelectProduct(featuredCleanser)}
              className="norie-quiz-next-btn"
            >
              <span>Explore Noryae Oat Cleanser</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onAddToBag && onAddToBag(featuredCleanser)}
              className="norie-quiz-prev-btn"
            >
              Add to Bag • ₹{featuredCleanser.price}
            </button>

            <button type="button" onClick={handleReset} className="norie-quiz-prev-btn">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}