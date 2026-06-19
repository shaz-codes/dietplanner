import { useState } from "react";
import Groq from "groq-sdk";

// TopNavBar Component
function TopNavBar() {
  return (
    <header className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-white/40 shadow-sm">
      <nav className="flex justify-between items-center px-lg py-md max-w-7xl mx-auto">
        <div className="text-headline-md font-headline-md font-bold text-primary">
          NutriAI
        </div>
        <div className="hidden md:flex items-center space-x-lg">
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-label-md font-label-md"
            href="#features"
          >
            Features
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-label-md font-label-md"
            href="#how-it-works"
          >
            How it Works
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-label-md font-label-md"
            href="#planner"
          >
            Planner
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-label-md font-label-md"
            href="#tips"
          >
            Tips
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-label-md font-label-md"
            href="#testimonials"
          >
            Testimonials
          </a>
        </div>
        <button className="bg-primary text-on-primary px-lg py-sm rounded-full font-label-md text-label-md hover:scale-105 transition-transform duration-200 active:scale-95 shadow-lg shadow-primary/20">
          Get Started
        </button>
      </nav>
    </header>
  );
}

// Hero Section Component
function HeroSection() {
  return (
    <section className="relative min-h-[921px] flex items-center pt-xl overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5"></div>
      </div>
      <div className="container mx-auto px-container-margin relative z-10 grid lg:grid-cols-2 gap-xl items-center">
        <div className="space-y-lg">
          <span className="inline-block px-md py-xs bg-primary-container/20 text-on-primary-container rounded-full text-caption font-caption uppercase tracking-wider">
            Precision Nutrition
          </span>
          <h1 className="text-display-lg font-display-lg text-on-surface leading-tight">
            Transform Your Health with{" "}
            <span className="text-primary">AI-Powered</span> Diet Planning
          </h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-xl">
            Say goodbye to generic meal plans. Our advanced clinical AI crafts personalized nutrition strategies based on your unique biology, goals, and lifestyle.
          </p>
          <div className="flex flex-wrap gap-md pt-md">
            <a
              className="px-xl py-md bg-primary text-on-primary rounded-lg font-label-md text-label-md shadow-xl shadow-primary/20 hover:translate-y-[-2px] transition-all"
              href="#planner"
            >
              Generate Diet Plan
            </a>
            <button className="px-xl py-md border border-outline text-primary rounded-lg font-label-md text-label-md hover:bg-white/50 backdrop-blur-sm transition-all">
              Learn More
            </button>
          </div>
        </div>
        <div className="hidden lg:block relative">
          <div className="glass-card rounded-xl p-md relative overflow-hidden group">
            <div
              className="w-full h-[500px] bg-cover bg-center rounded-lg shadow-inner"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA9ZGzmR43_DEdRV4MzKeYo9tbWyUzsrW8BkoSAsG915s4wsCO_-4wm1sODft6uY0jgnU6CKIDHd-Q7wVBUBRCWsoXWNTwT_gZBVbBEmEzebMwYg79ld3jfKe3k28heBN35q3R9N46J2UzoNWP9REyrmdf6cRyCExyuKbgN2h85GQsdAhHMRNbyz4KQWQoTTks13FywlqZEelnjbmCdZn_bH9BrUWH1OA2kuN3oz0xVUbmDNis8pjfJ05Bz77RBg-6zCXhGCodBKsaL')",
              }}
            ></div>
            <div className="absolute top-md right-md glass-card p-sm rounded-lg flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                nutrition
              </span>
              <span className="text-caption font-caption text-on-surface">
                98% Match
              </span>
            </div>
            <div className="absolute bottom-lg left-lg right-lg glass-card p-md rounded-lg transform transition-transform group-hover:scale-[1.02]">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-label-md font-label-md text-primary">
                    Dinner recommendation
                  </p>
                  <p className="text-headline-md font-headline-md">
                    Superfood Quinoa Bowl
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-caption font-caption text-on-surface-variant">
                    Estimated
                  </p>
                  <p className="text-headline-md font-headline-md text-secondary">
                    420kcal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Section Component
function FeaturesSection() {
  const features = [
    {
      icon: "restaurant",
      title: "Personalized Diet Plans",
      description: "Daily schedules tailored to your basal metabolic rate and specific nutrient requirements.",
      iconBg: "primary-container",
      iconColor: "primary",
    },
    {
      icon: "calculate",
      title: "BMI Calculator",
      description: "Advanced tracking of your body composition metrics with historical trend analysis.",
      iconBg: "secondary-container",
      iconColor: "secondary",
    },
    {
      icon: "bolt",
      title: "Calorie Tracking",
      description: "Effortless logging with AI image recognition and barcode scanning technology.",
      iconBg: "primary-container",
      iconColor: "primary",
    },
    {
      icon: "analytics",
      title: "Nutrition Analysis",
      description: "Micro and macro-nutrient breakdown for every meal you consume.",
      iconBg: "secondary-container",
      iconColor: "secondary",
    },
    {
      icon: "local_dining",
      title: "Meal Recommendations",
      description: "Intelligent suggestions based on your local grocery availability and preferences.",
      iconBg: "primary-container",
      iconColor: "primary",
    },
    {
      icon: "water_drop",
      title: "Water Intake",
      description: "Smart hydration reminders based on activity levels and environmental weather data.",
      iconBg: "secondary-container",
      iconColor: "secondary",
    },
  ];

  return (
    <section className="py-xl bg-surface" id="features">
      <div className="max-w-7xl mx-auto px-container-margin">
        <div className="text-center mb-xl">
          <h2 className="text-headline-lg font-headline-lg mb-md">
            Science-Backed Performance
          </h2>
          <p className="text-body-md font-body-md text-on-surface-variant max-w-2xl mx-auto">
            Our platform combines clinical nutrition research with deep learning to provide professional-grade insights at your fingertips.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="glass-card p-lg rounded-lg hover:translate-y-[-4px] transition-all duration-300"
            >
              <div
                className={`w-12 h-12 bg-${feature.iconBg}/20 rounded-lg flex items-center justify-center mb-md`}
              >
                <span
                  className={`material-symbols-outlined text-${feature.iconColor}`}
                >
                  {feature.icon}
                </span>
              </div>
              <h3 className="text-headline-md font-headline-md mb-xs">
                {feature.title}
              </h3>
              <p className="text-body-md font-body-md text-on-surface-variant">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  return (
    <section className="py-xl relative" id="how-it-works">
      <div className="max-w-7xl mx-auto px-container-margin relative z-10">
        <div className="text-center mb-xl">
          <h2 className="text-headline-lg font-headline-lg mb-md">
            How It Works
          </h2>
          <p className="text-body-md font-body-md text-on-surface-variant max-w-2xl mx-auto">
            Four simple steps to your optimal nutrition profile.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-px border-t-2 border-dashed border-outline-variant z-0"></div>
          {[
            { num: 1, title: "Enter Details", desc: "Input your age, weight, and activity metrics." },
            { num: 2, title: "Select Goal", desc: "Define if you want to lose, gain, or maintain." },
            { num: 3, title: "AI Analyzes", desc: "Our neural network calculates your optimal plan." },
            { num: 4, title: "Get Plan", desc: "Receive a 100% customized nutrition schedule." },
          ].map((step) => (
            <div key={step.num} className="relative z-10 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white border-4 border-primary shadow-lg flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
                <span className="text-headline-md font-bold text-primary">
                  {step.num}
                </span>
              </div>
              <h4 className="text-label-md font-bold mb-xs">{step.title}</h4>
              <p className="text-caption font-caption text-on-surface-variant px-md">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// AI Diet Planner Form Component
function AIPlannerSection() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: "",
    gender: "Male",
    height: "",
    weight: "",
    activityLevel: "Moderate",
  });
  const [loading, setLoading] = useState(false);
  const [dietPlan, setDietPlan] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleActivityLevel = (level) => {
    setFormData((prev) => ({
      ...prev,
      activityLevel: level,
    }));
  };

  const calculateBMI = () => {
    const heightM = formData.height / 100;
    return (formData.weight / (heightM * heightM)).toFixed(1);
  };

  const generateDietPlan = async () => {
    setLoading(true);
    try {
      const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true,
      });

      const bmi = calculateBMI();

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `
Generate a personalized healthy diet plan with the following details:

Personal Information:
- Age: ${formData.age} years
- Gender: ${formData.gender}
- Height: ${formData.height} cm
- Weight: ${formData.weight} kg
- BMI: ${bmi}
- Activity Level: ${formData.activityLevel}

Please provide:
1. Daily calorie target based on activity level
2. Macronutrient breakdown (Proteins, Fats, Carbs percentages)
3. Breakfast recommendation with nutritional info
4. Lunch recommendation with nutritional info
5. Evening Snack recommendation with nutritional info
6. Dinner recommendation with nutritional info
7. Hydration tips based on activity level
8. General health and nutrition tips

Format the response in a clear, readable way with sections separated by lines.
            `,
          },
        ],
        model: "llama-3.3-70b-versatile",
      });

      setDietPlan(
        chatCompletion.choices[0]?.message?.content || "No response received."
      );
      setShowResults(true);
    } catch (error) {
      console.error(error);
      setDietPlan("Error generating diet plan. Please try again.");
    }
    setLoading(false);
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      generateDietPlan();
    }
  };

  const progressPercent = (step / 3) * 100;

  return (
    <section className="py-xl bg-surface-container-low" id="planner">
      <div className="max-w-4xl mx-auto px-container-margin">
        {!showResults ? (
          <div className="glass-card p-xl rounded-xl">
            <div className="flex justify-between items-center mb-lg">
              <h2 className="text-headline-lg font-headline-lg">AI Planner</h2>
              <span className="text-label-md font-label-md text-primary">
                Step {step} of 3
              </span>
            </div>
            <div className="w-full bg-surface-container-highest h-2 rounded-full mb-xl overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <form className="space-y-lg">
              {step === 1 && (
                <>
                  <div className="grid md:grid-cols-2 gap-md">
                    <div className="space-y-xs">
                      <label className="text-label-md font-label-md text-on-surface-variant">
                        Age
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        placeholder="e.g. 25"
                        className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 transition-all text-body-md font-body-md py-xs outline-none"
                      />
                    </div>
                    <div className="space-y-xs">
                      <label className="text-label-md font-label-md text-on-surface-variant">
                        Gender
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 transition-all text-body-md font-body-md py-xs outline-none"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Non-binary</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-md">
                    <div className="space-y-xs">
                      <label className="text-label-md font-label-md text-on-surface-variant">
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleInputChange}
                        placeholder="e.g. 175"
                        className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 transition-all text-body-md font-body-md py-xs outline-none"
                      />
                    </div>
                    <div className="space-y-xs">
                      <label className="text-label-md font-label-md text-on-surface-variant">
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleInputChange}
                        placeholder="e.g. 70"
                        className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 transition-all text-body-md font-body-md py-xs outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-xs">
                    <label className="text-label-md font-label-md text-on-surface-variant">
                      Activity Level
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-sm pt-sm">
                      {["Sedentary", "Moderate", "Active", "Athlete"].map(
                        (level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => handleActivityLevel(level)}
                            className={`p-md rounded-lg border transition-all text-center ${
                              formData.activityLevel === level
                                ? "border-primary bg-primary/5"
                                : "border-outline-variant hover:border-primary hover:bg-primary/5"
                            }`}
                          >
                            <span className="text-caption font-bold block">
                              {level}
                            </span>
                          </button>
                        )
                      )}
                    </div>
                  </div>
                  <div className="bg-primary-container/10 p-md rounded-lg mt-lg">
                    <p className="text-body-md font-body-md text-on-surface">
                      <strong>Your Current Info:</strong>
                    </p>
                    <p className="text-body-md font-body-md text-on-surface-variant mt-sm">
                      Age: {formData.age} | Height: {formData.height}cm |
                      Weight: {formData.weight}kg | BMI: {calculateBMI()}
                    </p>
                  </div>
                </>
              )}

              {step === 3 && (
                <div className="bg-primary-container/10 p-md rounded-lg text-center">
                  <p className="text-body-lg font-body-lg text-on-surface mb-sm">
                    Ready to generate your personalized diet plan?
                  </p>
                  <p className="text-body-md font-body-md text-on-surface-variant">
                    Click "Generate Plan" to receive your customized nutrition
                    strategy based on your profile.
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-md pt-lg">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-xl py-md border border-outline text-primary rounded-lg font-label-md text-label-md hover:bg-primary/5 transition-all"
                  >
                    Previous
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={loading}
                  className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-md text-label-md shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {loading
                    ? "Generating..."
                    : step === 3
                    ? "Generate Plan"
                    : "Next Step"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-lg">
            <div className="flex justify-between items-center">
              <h2 className="text-headline-lg font-headline-lg">
                Your Personalized Plan
              </h2>
              <button
                onClick={() => {
                  setShowResults(false);
                  setStep(1);
                  setDietPlan("");
                }}
                className="px-lg py-md bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:scale-105 transition-transform"
              >
                Generate New Plan
              </button>
            </div>
            <div className="glass-card p-lg rounded-lg">
              <pre className="whitespace-pre-wrap text-body-md font-body-md text-on-surface overflow-auto max-h-[600px]">
                {dietPlan}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      title: "Marketing Director",
      rating: 5,
      text: "The AI recommended things I actually like eating! I've lost 15lbs in 3 months without feeling like I'm on a restrictive diet.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCARNjaKhHhsaNDxdzl9R0MfympouwlryT5SKcXfCOYzJ-lC2MBSkC2rBaLTyc_MIRwAf9ZoPLG2KRTXXE70gnJr-wro_DM0MBh4oIj35FkAVYzqIiSuRRrzrYgKyG6ExtHaVCLqf4sVmugj39wZWTvsfqd8s24nIUzzFymi69zuY6WV-4OPPLd-3EgXUfqau-WEiNlEvFJ22a15Pwr0siHYi_J9F7ISFHEUBtBg1U1tD70bOZHOjIgHwcHD_7A69LcBkgstB19ew_7",
    },
    {
      name: "Marcus Chen",
      title: "Software Engineer",
      rating: 4.5,
      text: "Finally, a tool that understands macros. The integration with grocery lists is a game changer for my busy schedule.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAj5j-Gt-MxdSg-vcLafP4gKIuQHGBEGmu0Y9OmwjMJAFbv07TvhezvBYf-qSE-USvqaAZmypGQFHAEd0CxL-x9z5It8DHLoQ0TXoF1KBarzuyKMmf9qjdCAyEAcf2Vx_L9mzuC1yB0MILM7QIOrVV75YEJpSWUD3aPvoqwnwk0GjkYHvyF33-U943NzlDyTT7HRa9KpG8A2ZXnWg3k6_j85TEyTpJnqVuBw7gIoGLGf47IZpJYX63elS-XMp_PAy8yc5rl_KfSR50f",
    },
    {
      name: "Elena Rodriguez",
      title: "Nutrition Enthusiast",
      rating: 5,
      text: "I use it for my whole family. The diversity of meal options keeps everyone happy and healthy.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsg-CkmgwPkgEJFaYdyLzTvgQm-Tk1fKwbmafZVuXTtgK8F5m4jzHyBgmgJuHYyQM6ZQkHsQgISTpmABN42kNGxZmcwQFnf8U7VZC7jUKFBMVkPWjKSf8ViiaO5pO_rAE7JNBBdTz_34Yt2SHWR74rF2o6Bg-5a65bHQKBtENPBcCo4uZXB-EsWige3qQFulQNn9aTEIV_8IjQy9koNUhoYdtVnx3bLbhqxh5TDXxejXveT9JZgv51tLAODGkkRide0owrw-nusEak",
    },
  ];

  return (
    <section className="py-xl" id="testimonials">
      <div className="max-w-7xl mx-auto px-container-margin">
        <div className="text-center mb-xl">
          <h2 className="text-headline-lg font-headline-lg mb-md">
            Real Success Stories
          </h2>
          <p className="text-body-md font-body-md text-on-surface-variant">
            Join thousands of members who achieved their goal weight with NutriAI.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="glass-card p-lg rounded-lg relative">
              <div className="absolute -top-6 left-lg w-12 h-12 rounded-full border-4 border-white overflow-hidden shadow-md">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-md">
                <div className="flex text-secondary-container mb-sm">
                  {[...Array(Math.floor(testimonial.rating))].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                  {testimonial.rating % 1 !== 0 && (
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star_half
                    </span>
                  )}
                </div>
                <p className="text-body-md font-body-md italic text-on-surface-variant mb-md">
                  "{testimonial.text}"
                </p>
                <h5 className="text-label-md font-bold">{testimonial.name}</h5>
                <p className="text-caption font-caption text-on-surface-variant">
                  {testimonial.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      q: "How does the AI create my plan?",
      a: "Our proprietary algorithm processes over 50 data points including your BMI, age, activity level, and known clinical nutrition standards to build a balanced macro-nutrient profile specifically for your goals.",
    },
    {
      q: "Is NutriAI suitable for vegans?",
      a: "Absolutely. During setup, you can select from over 15 dietary preferences including Vegan, Keto, Paleo, Gluten-Free, and Mediterranean.",
    },
    {
      q: "Can I sync it with my fitness tracker?",
      a: "Yes, we support integration with Apple Health, Google Fit, Fitbit, and Garmin to automatically adjust your calorie targets based on actual daily expenditure.",
    },
  ];

  return (
    <section className="py-xl bg-surface">
      <div className="max-w-3xl mx-auto px-container-margin">
        <h2 className="text-headline-lg font-headline-lg text-center mb-xl">
          Frequently Asked Questions
        </h2>
        <div className="space-y-md">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-card rounded-lg overflow-hidden transition-all">
              <button
                onClick={() =>
                  setOpenFAQ(openFAQ === idx ? null : idx)
                }
                className="w-full p-lg flex justify-between items-center text-left hover:bg-primary-container/5 transition-colors"
              >
                <span className="text-label-md font-bold">
                  {faq.q}
                </span>
                <span
                  className={`material-symbols-outlined transition-transform ${
                    openFAQ === idx ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openFAQ === idx && (
                <div className="px-lg pb-lg text-body-md font-body-md text-on-surface-variant border-t border-outline-variant">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Newsletter Section
function NewsletterSection() {
  return (
    <section className="py-xl">
      <div className="max-w-5xl mx-auto px-container-margin">
        <div className="glass-card rounded-xl p-xl relative overflow-hidden text-center">
          <div className="relative z-10 space-y-md">
            <h2 className="text-headline-lg font-headline-lg">
              Stay Ahead of the Curve
            </h2>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-xl mx-auto">
              Get the latest nutrition science and AI-generated recipes delivered straight to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-sm max-w-lg mx-auto pt-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-lg py-md rounded-lg glass-card border border-outline-variant focus:border-primary focus:ring-0 outline-none"
              />
              <button className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-md text-label-md shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                Subscribe
              </button>
            </div>
            <p className="text-caption font-caption text-on-surface-variant">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="w-full py-xl bg-surface border-t border-outline-variant">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg px-lg max-w-7xl mx-auto">
        <div className="space-y-md">
          <div className="text-headline-md font-headline-md font-bold text-primary">
            NutriAI
          </div>
          <p className="text-body-md font-body-md text-on-surface-variant">
            The future of clinical-grade personal nutrition, powered by intelligence.
          </p>
          <div className="flex gap-md">
            <a
              href="#"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined">public</span>
            </a>
            <a
              href="#"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
          </div>
        </div>
        <div>
          <h6 className="text-label-md font-bold mb-md uppercase tracking-widest text-primary">
            Product
          </h6>
          <ul className="space-y-sm">
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                AI Planner
              </a>
            </li>
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                Macro Calculator
              </a>
            </li>
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                Recipe Explorer
              </a>
            </li>
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                Integrations
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h6 className="text-label-md font-bold mb-md uppercase tracking-widest text-primary">
            Company
          </h6>
          <ul className="space-y-sm">
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                Clinical Research
              </a>
            </li>
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="text-body-md text-on-surface-variant hover:underline transition-colors">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h6 className="text-label-md font-bold mb-md uppercase tracking-widest text-primary">
            Contact
          </h6>
          <ul className="space-y-sm">
            <li className="text-body-md text-on-surface-variant">
              support@nutriai.com
            </li>
            <li className="text-body-md text-on-surface-variant">
              1-800-NUTRI-AI
            </li>
            <li className="text-body-md text-on-surface-variant">
              Palo Alto, CA
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-lg mt-xl pt-lg border-t border-outline-variant text-center">
        <p className="text-caption font-caption text-on-surface-variant">
          © 2024 NutriAI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="w-full min-h-screen bg-surface">
      <TopNavBar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AIPlannerSection />
        <TestimonialsSection />
        <FAQSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
