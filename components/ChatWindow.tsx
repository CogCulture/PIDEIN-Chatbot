"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  Send, CheckCircle2, ShieldAlert, Wrench, ChevronRight,
  HelpCircle, MessageSquare, Tag, Search, Clock,
  Sparkles, Mic, MicOff, Users, FileText, ArrowLeft,
  Wifi, Radio, Cable, Shield, Building2, Package,
} from "lucide-react";
import { useChat } from "@/hooks/useChat";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import SuggestionChips from "./SuggestionChips";
import ChatHeader from "./ChatHeader";
import { Logo } from "./Logo";
import {
  PIDEIN_PRODUCTS,
  DIY_SOLUTIONS,
  PRODUCT_CATEGORIES,
  PideinProduct,
} from "@/constants/pideinData";

// ─── TYPE DEFINITIONS ────────────────────────────────────────────────────────

interface ChatWindowProps {
  onClose: () => void;
  onMinimize: () => void;
  isFullScreen: boolean;
  onToggleFullScreen: () => void;
}

type MenuState =
  | "menu"
  | "chat"
  | "explore_products"
  | "technical_support"
  | "request_quote"
  | "order_tracking"
  | "warranty_service"
  | "speak_specialist";

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function ChatWindow({ onClose, onMinimize, isFullScreen, onToggleFullScreen }: ChatWindowProps) {
  const { messages, sendMessage, isLoading, setMessages } = useChat() as any;
  const [input, setInput] = useState("");
  const charCount = input.length;
  const [menuState, setMenuState] = useState<MenuState>("menu");

  // User details
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userCompany, setUserCompany] = useState("");
  const [userType, setUserType] = useState<"procurement" | "engineer" | "decisionmaker" | "operations" | "partner" | "">("");
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<1 | 2>(1);

  // Forms
  const [quoteForm, setQuoteForm] = useState({ product: "", quantity: "", timeline: "", requirements: "", name: "", email: "", company: "", phone: "" });
  const [serviceForm, setServiceForm] = useState({ product: "", issue: "", serialNo: "", name: "", phone: "", email: "" });
  const [registerForm, setRegisterForm] = useState({ serial: "", invoice: "", date: "", name: "", email: "", product: "" });
  const [partnerForm, setPartnerForm] = useState({ company: "", type: "", region: "", name: "", email: "", phone: "" });

  // Tickets
  const [serviceTickets, setServiceTickets] = useState<any[]>([]);
  const [registeredProducts, setRegisteredProducts] = useState<any[]>([]);
  const [trackPhoneInput, setTrackPhoneInput] = useState("");
  const [trackingResults, setTrackingResults] = useState<any[] | null>(null);
  const [registerTab, setRegisterTab] = useState<"register" | "view">("register");
  const [serviceTab, setServiceTab] = useState<"raise" | "track">("raise");

  // Voice / Speech-to-Text
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // ─── INIT ────────────────────────────────────────────────────────────────

  // Check speech recognition support
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setSpeechSupported(!!SpeechRecognition);
  }, []);

  // Load from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const tickets = localStorage.getItem("pidein_service_tickets");
      if (tickets) {
        setServiceTickets(JSON.parse(tickets));
      } else {
        const sample = [
          {
            id: "PIDEIN-SR-301847",
            name: "Rajesh Kumar",
            phone: "9876543210",
            product: "PIDEIN Factory Automation Controllers",
            issue: "Controller not responding after firmware update",
            serialNo: "PID-FA-884729",
            status: "Engineer Assigned",
            dateCreated: "2026-06-08",
          },
        ];
        localStorage.setItem("pidein_service_tickets", JSON.stringify(sample));
        setServiceTickets(sample);
      }

      const products = localStorage.getItem("pidein_registered_products");
      if (products) {
        setRegisteredProducts(JSON.parse(products));
      } else {
        const sample = [
          {
            serial: "PID-FA-884729",
            name: "Rajesh Kumar",
            email: "rajesh@example.com",
            invoice: "INV-2026-4401",
            date: "2026-01-15",
            product: "PIDEIN Factory Automation Controllers",
            warrantyExpires: "2027-01-15",
            daysLeft: 220,
          },
        ];
        localStorage.setItem("pidein_registered_products", JSON.stringify(sample));
        setRegisteredProducts(sample);
      }
    }
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (menuState === "chat") {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, menuState]);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
    }
  }, [input]);

  // ─── SPEECH TO TEXT ──────────────────────────────────────────────────────

  const startRecording = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    recognition.onstart = () => setIsRecording(true);

    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInput(transcript);
    };

    recognition.onend = () => {
      setIsRecording(false);
      recognitionRef.current = null;
    };

    recognition.onerror = () => {
      setIsRecording(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, []);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  // ─── HELPERS ─────────────────────────────────────────────────────────────

  const appendAssistantMessage = (text: string) => {
    const newMsg = { id: Math.random().toString(), role: "assistant", content: text, timestamp: Date.now() };
    if (setMessages) setMessages((prev: any) => [...prev, newMsg]);
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    if (isRecording) stopRecording();
    setMenuState("chat");
    sendMessage(trimmed, userName);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ─── MENU ACTIONS ────────────────────────────────────────────────────────

  const handleAction = (actionKey: string) => {
    if (actionKey === "explore_products") { setMenuState("explore_products"); return; }
    if (actionKey === "technical_support") { setMenuState("technical_support"); return; }
    if (actionKey === "request_quote") { setMenuState("request_quote"); return; }
    if (actionKey === "order_tracking") { setMenuState("order_tracking"); return; }
    if (actionKey === "warranty_service") { setMenuState("warranty_service"); return; }
    if (actionKey === "speak_specialist") { setMenuState("speak_specialist"); return; }
    if (actionKey === "contact_us") {
      setMenuState("chat");
      appendAssistantMessage(
        "**PIDEIN Enquiries**\n\n" +
        "- **Sales & Procurement**: Request a quote via **Request a Quote** in the menu\n" +
        "- **Technical Support**: Raise a ticket via **Technical Support** in the menu\n" +
        "- **Partnership & OEM Enquiries**: Reach out via **Speak with a Specialist**\n" +
        "- **Website**: [industry.panasonic.eu](https://industry.panasonic.eu/)\n\n" +
        "You can also raise a support ticket directly using **Technical Support** from our menu."
      );
      return;
    }
  };

  const PERSONA_CHIPS: Record<string, { label: string; prompt: string }[]> = {
    procurement: [
      { label: "Can PIDEIN design an integrated solution for a manufacturing facility?", prompt: "Can PIDEIN design an integrated solution for a manufacturing facility?" },
      { label: "What factory automation components does PIDEIN offer?", prompt: "What factory automation components does PIDEIN offer?" },
      { label: "What HVAC solutions does PIDEIN offer for commercial facilities?", prompt: "What HVAC solutions does PIDEIN offer for commercial facilities?" },
      { label: "What is the range of solutions PIDEIN offers?", prompt: "What is the range of solutions PIDEIN offers?" },
    ],
    engineer: [
      { label: "What automotive components does PIDEIN offer for EV platforms?", prompt: "What automotive components does PIDEIN offer for EV platforms?" },
      { label: "What are the technical specifications for PIDEIN's factory automation controllers?", prompt: "What are the technical specifications for PIDEIN's factory automation controllers?" },
      { label: "How does PIDEIN's Infrastructure & ICT portfolio support connectivity projects?", prompt: "How does PIDEIN's Infrastructure & ICT portfolio support connectivity projects?" },
      { label: "What sensing and vision components does PIDEIN offer?", prompt: "What sensing and vision components does PIDEIN offer?" },
    ],
    decisionmaker: [
      { label: "What is PIDEIN's positioning across Automotive, HVAC, Infrastructure & ICT, and Factory Automation?", prompt: "What is PIDEIN's positioning across Automotive, HVAC, Infrastructure & ICT, and Factory Automation?" },
      { label: "How does PIDEIN support long-term industrial partnerships?", prompt: "How does PIDEIN support long-term industrial partnerships?" },
      { label: "What makes PIDEIN a strong technology partner for industrial innovation?", prompt: "What makes PIDEIN a strong technology partner for industrial innovation?" },
      { label: "Put me in touch with PIDEIN's leadership team.", prompt: "Put me in touch with PIDEIN's leadership team." },
    ],
    operations: [
      { label: "How do I raise a service ticket for a PIDEIN component?", prompt: "How do I raise a service ticket for a PIDEIN component?" },
      { label: "A PIDEIN factory automation controller on our line isn't powering on: what should I check?", prompt: "A PIDEIN factory automation controller on our line isn't powering on: what should I check?" },
      { label: "How do I check the warranty status on a PIDEIN component?", prompt: "How do I check the warranty status on a PIDEIN component?" },
      { label: "Our HVAC system seems to be underperforming: what should I check first?", prompt: "Our HVAC system seems to be underperforming: what should I check first?" },
    ],
    partner: [
      { label: "What kind of OEM partnerships does PIDEIN offer?", prompt: "What kind of OEM partnerships does PIDEIN offer?" },
      { label: "Can PIDEIN support system integrators across its four verticals?", prompt: "Can PIDEIN support system integrators across its four verticals?" },
      { label: "How do I become a PIDEIN channel partner?", prompt: "How do I become a PIDEIN channel partner?" },
      { label: "What regions does PIDEIN serve?", prompt: "What regions does PIDEIN serve?" },
    ],
    default: [
      { label: "What is the range of solutions PIDEIN offers?", prompt: "What is the range of solutions PIDEIN offers?" },
      { label: "What verticals does PIDEIN operate in?", prompt: "What verticals does PIDEIN operate in?" },
      { label: "How do I become a PIDEIN partner?", prompt: "How do I become a PIDEIN partner?" },
      { label: "Tell me about PIDEIN's factory automation solutions.", prompt: "Tell me about PIDEIN's factory automation solutions." },
    ],
  };

  const handleSuggestionSelect = (prompt: string) => {
    setMenuState("chat");
    sendMessage(prompt, userName);
  };

  // ─── FORM SUBMIT HANDLERS ────────────────────────────────────────────────

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteForm.product && quoteForm.name && quoteForm.email && quoteForm.company) {
      const quoteId = "PIDEIN-QR-" + Math.floor(100000 + Math.random() * 900000);
      setMenuState("chat");
      appendAssistantMessage(
        `**Quote Request Submitted Successfully!**\n\n` +
        `• **Quote ID**: \`${quoteId}\`\n` +
        `• **Contact Name**: ${quoteForm.name}\n` +
        `• **Company**: ${quoteForm.company}\n` +
        `• **Solution of Interest**: ${quoteForm.product}\n` +
        `• **Estimated Quantity**: ${quoteForm.quantity || "To be discussed"}\n` +
        `• **Project Timeline**: ${quoteForm.timeline || "To be discussed"}\n\n` +
        `Our sales team will reach out to **${quoteForm.email}** within **1 business day** with a customised proposal. You can also reach out via **Speak with a Specialist**.`
      );
      setQuoteForm({ product: "", quantity: "", timeline: "", requirements: "", name: "", email: "", company: "", phone: "" });
    }
  };

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceForm.product && serviceForm.issue && serviceForm.name && serviceForm.phone) {
      const ticketId = "PIDEIN-SR-" + Math.floor(100000 + Math.random() * 900000);
      const newTicket = {
        id: ticketId,
        name: serviceForm.name,
        phone: serviceForm.phone,
        product: serviceForm.product,
        issue: serviceForm.issue,
        serialNo: serviceForm.serialNo,
        status: "Engineer Assigned",
        dateCreated: new Date().toLocaleDateString(),
      };
      const updated = [...serviceTickets, newTicket];
      setServiceTickets(updated);
      localStorage.setItem("pidein_service_tickets", JSON.stringify(updated));
      setMenuState("chat");
      appendAssistantMessage(
        `**Support Ticket Raised Successfully!**\n\n` +
        `• **Ticket ID**: \`${ticketId}\`\n` +
        `• **Customer**: ${serviceForm.name}\n` +
        `• **Product**: ${serviceForm.product}\n` +
        `• **Serial No**: ${serviceForm.serialNo || "Not provided"}\n` +
        `• **Issue**: ${serviceForm.issue}\n` +
        `• **Status**: **Engineer Assigned**\n\n` +
        `A PIDEIN technical engineer will contact you at **${serviceForm.phone}** shortly. Track this ticket anytime via **Technical Support → Track Tickets** in the menu.`
      );
      setServiceForm({ product: "", issue: "", serialNo: "", name: "", phone: "", email: "" });
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerForm.serial && registerForm.invoice && registerForm.date && registerForm.name && registerForm.email && registerForm.product) {
      const newProduct = {
        serial: registerForm.serial.toUpperCase(),
        name: registerForm.name,
        email: registerForm.email,
        invoice: registerForm.invoice.toUpperCase(),
        date: registerForm.date,
        product: registerForm.product,
        warrantyExpires: new Date(new Date(registerForm.date).setFullYear(new Date(registerForm.date).getFullYear() + 3)).toISOString().split("T")[0],
        daysLeft: 1095,
      };
      const updated = [...registeredProducts, newProduct];
      setRegisteredProducts(updated);
      localStorage.setItem("pidein_registered_products", JSON.stringify(updated));
      setUserName(registerForm.name);
      setMenuState("chat");
      appendAssistantMessage(
        `**Product Registered Successfully!**\n\n` +
        `• **Customer**: ${registerForm.name}\n` +
        `• **Product**: ${registerForm.product}\n` +
        `• **Serial Number**: \`${registerForm.serial.toUpperCase()}\`\n` +
        `• **Invoice**: \`${registerForm.invoice.toUpperCase()}\`\n` +
        `• **3-Year Warranty Expiry**: ${newProduct.warrantyExpires}\n` +
        `• **Status**: **Active: Full Coverage**\n\n` +
        `A warranty confirmation has been linked to **${registerForm.email}**. You can access technical support and firmware updates for this product.`
      );
      setRegisterForm({ serial: "", invoice: "", date: "", name: "", email: "", product: "" });
    }
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (partnerForm.company && partnerForm.name && partnerForm.email) {
      setMenuState("chat");
      appendAssistantMessage(
        `**Partner Application Submitted!**\n\n` +
        `• **Company**: ${partnerForm.company}\n` +
        `• **Partnership Type**: ${partnerForm.type || "To be determined"}\n` +
        `• **Region / Territory**: ${partnerForm.region || "Pan India"}\n` +
        `• **Contact**: ${partnerForm.name} (${partnerForm.email})\n\n` +
        `Our PIDEIN partner engagement team will review your application and reach out within **2–3 business days** to discuss partnership models, territories, and next steps.\n\n` +
        `For urgent queries, visit [industry.panasonic.eu](https://industry.panasonic.eu/).`
      );
      setPartnerForm({ company: "", type: "", region: "", name: "", email: "", phone: "" });
    }
  };

  // ─── ONBOARDING ──────────────────────────────────────────────────────────

  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim() && userEmail.trim()) {
      localStorage.setItem("pidein_username", userName.trim());
      localStorage.setItem("pidein_useremail", userEmail.trim());
      if (userPhone.trim()) {
        localStorage.setItem("pidein_userphone", userPhone.trim());
      }
      localStorage.setItem("pidein_usertype", userType);
      localStorage.setItem("pidein_onboarded", "true");
      setIsOnboarded(true);
      if (messages.length === 0) {
        let greeting = "";
        const namePart = userName.trim() ? ` ${userName.trim()}` : "";
        if (userType === "partner") {
          greeting = `**Welcome${namePart}!** Thank you for connecting as a **PIDEIN Partner / OEM**.\n\nI'm ARC. I can help you with solution information, partnership enquiries, and OEM onboarding. How can I assist you today?`;
        } else if (userType === "decisionmaker") {
          greeting = `**Welcome${namePart}!** Thank you for your interest in **PIDEIN as a Decision-Maker**.\n\nI'm ARC. I can help you with solution overviews, capability briefings, and strategic partnership discussions. How can I assist you today?`;
        } else if (userType === "engineer") {
          greeting = `**Welcome${namePart}!** Thank you for reaching out as an **R&D / Design Engineer**.\n\nI'm ARC. I can help you with technical specifications, integration guidance, and solution comparisons. How can I assist you today?`;
        } else if (userType === "operations") {
          greeting = `**Welcome${namePart}!** Thank you for connecting as part of a **PIDEIN Manufacturing & Operations** team.\n\nI'm ARC. I can help you with day-to-day support, troubleshooting, and service requests. How can I assist you today?`;
        } else if (userType === "procurement") {
          greeting = `**Welcome${namePart}!** Welcome to **ARC**.\n\nI'm your guide to PIDEIN's Automotive, HVAC, Infrastructure & ICT, and Factory Automation solutions. How can I help you today?`;
        } else {
          greeting = `**Welcome!** Welcome to **ARC**.\n\nI'm your guide to PIDEIN's Automotive, HVAC, Infrastructure & ICT, and Factory Automation solutions. How can I help you today?`;
        }
        appendAssistantMessage(greeting);
      }
    }
  };

  const handleSkipOnboarding = () => {
    localStorage.setItem("pidein_onboarded", "true");
    if (userType) {
      localStorage.setItem("pidein_usertype", userType);
    }
    setIsOnboarded(true);
    if (messages.length === 0) {
      let greeting = "";
      if (userType === "partner") {
        greeting = `**Welcome!** Thank you for connecting as a **PIDEIN Partner / OEM**.\n\nI'm ARC. I can help you with solution information, partnership enquiries, and OEM onboarding. How can I assist you today?`;
      } else if (userType === "decisionmaker") {
        greeting = `**Welcome!** Thank you for your interest in **PIDEIN as a Decision-Maker**.\n\nI'm ARC. I can help you with solution overviews, capability briefings, and strategic partnership discussions. How can I assist you today?`;
      } else if (userType === "engineer") {
        greeting = `**Welcome!** Thank you for reaching out as an **R&D / Design Engineer**.\n\nI'm ARC. I can help you with technical specifications, integration guidance, and solution comparisons. How can I assist you today?`;
      } else if (userType === "operations") {
        greeting = `**Welcome!** Thank you for connecting as part of a **PIDEIN Manufacturing & Operations** team.\n\nI'm ARC. I can help you with day-to-day support, troubleshooting, and service requests. How can I assist you today?`;
      } else if (userType === "procurement") {
        greeting = `**Welcome!** Welcome to **ARC**.\n\nI'm your guide to PIDEIN's Automotive, HVAC, Infrastructure & ICT, and Factory Automation solutions. How can I help you today?`;
      } else {
        greeting = `**Welcome to ARC!**\n\nI'm your guide to PIDEIN's Automotive, HVAC, Infrastructure & ICT, and Factory Automation solutions. How can I help you today?`;
      }
      appendAssistantMessage(greeting);
    }
  };

  // ─── INPUT STYLE HELPERS ─────────────────────────────────────────────────

  const inputClass = "w-full bg-white/80 border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#0041C0] transition-colors text-gray-800 placeholder-gray-400";
  const labelClass = "block text-[10px] font-bold text-gray-500 mb-1";
  const primaryBtn = "flex-1 bg-[#0041C0] text-white py-2.5 rounded-lg text-xs font-bold hover:bg-[#002F6C] transition-colors";
  const secondaryBtn = "bg-white/60 text-gray-600 px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-white/90 transition-colors border border-gray-200";

  const renderChatInput = () => {
    return (
      <div className="flex items-center gap-2 bg-white/90 rounded-xl border border-[#0041C0] px-3 py-2 focus-within:border-[#002F6C] focus-within:ring-1 focus-within:ring-[#002F6C] transition-colors shadow-sm w-full">
        <textarea
          ref={textareaRef}
          rows={1}
          maxLength={500}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isRecording ? "Listening… speak now" : "Ask ARC…"}
          className="flex-1 bg-transparent resize-none text-sm text-gray-800 placeholder-gray-400 outline-none leading-none max-h-24 overflow-hidden"
          style={{ height: "20px" }}
        />
        <div className="flex items-center gap-2">
          {charCount > 400 && (
            <span className={`text-xs ${charCount >= 500 ? "text-[#00B8D4]" : "text-gray-400"}`}>
              {charCount}/500
            </span>
          )}

          {/* Microphone button */}
          {speechSupported && (
            <button
              onClick={toggleRecording}
              title={isRecording ? "Stop recording" : "Speak your message"}
              aria-label={isRecording ? "Stop voice input" : "Start voice input"}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                isRecording
                  ? "bg-[#00B8D4] text-white mic-recording"
                  : "bg-black/5 text-gray-500 hover:bg-[#0041C0]/10 hover:text-[#0041C0]"
              }`}
            >
              {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
          )}

          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0041C0] to-[#002F6C] flex items-center justify-center text-white hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    );
  };

  // ─── RENDER ──────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full bg-transparent overflow-hidden relative">
      <ChatHeader
        onClose={onClose}
        onMinimize={onMinimize}
        isFullScreen={isFullScreen}
        onToggleFullScreen={onToggleFullScreen}
      />



      {/* Main Scroll Content */}
      <div className="flex-1 overflow-y-auto scroll-smooth">

        {/* ── ONBOARDING ─────────────────────────────────────── */}
        {!isOnboarded ? (
          <div className="flex flex-col justify-center items-center p-6 min-h-full">
            <div className="w-full max-w-sm bg-white/85 backdrop-blur-md rounded-2xl border border-gray-200 p-6 shadow-2xl text-center relative">
              {onboardingStep === 1 ? (
                <>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#0041C0] to-[#002F6C] rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg">
                    <Users size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug font-heading">Welcome to ARC</h3>
                  <p className="text-xs text-gray-500 mt-1.5 mb-5 leading-relaxed">
                    Select your role to help us tailor your experience.
                  </p>

                  <div className="space-y-4 text-left">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 mb-1">I am a…</label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          { val: "procurement", label: "Procurement" },
                          { val: "engineer", label: "Engineer / R&D" },
                          { val: "decisionmaker", label: "Decision-Maker" },
                          { val: "operations", label: "Operations" },
                          { val: "partner", label: "Partner / OEM", span: true },
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setUserType(opt.val as any)}
                            className={`flex items-center justify-center p-3 rounded-xl border-2 text-xs font-semibold transition-all ${opt.span ? "col-span-2" : ""} ${
                              userType === opt.val
                                ? "border-[#0041C0] bg-[#0041C0]/10 text-[#0041C0] shadow-lg shadow-[#0041C0]/10"
                                : "border-gray-200 bg-white/60 text-gray-600 hover:border-[#0041C0]/40 hover:bg-[#0041C0]/5 hover:text-[#0041C0]"
                            }`}
                          >
                            <span className="text-center leading-tight">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!userType}
                      onClick={() => setOnboardingStep(2)}
                      className="w-full bg-gradient-to-r from-[#0041C0] to-[#002F6C] text-white py-3 rounded-xl text-xs font-bold hover:opacity-90 transition-opacity shadow-md mt-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>

                    <button
                      type="button"
                      onClick={() => setOnboardingStep(2)}
                      className="text-gray-400 hover:text-gray-600 text-[11px] font-medium transition-colors mt-2 block mx-auto underline cursor-pointer"
                    >
                      Skip for now
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(1)}
                    className="absolute top-4 left-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-1 text-xs font-medium"
                    title="Back to role selection"
                    aria-label="Back to step 1"
                  >
                    <ArrowLeft size={16} />
                  </button>

                  <div className="w-14 h-14 bg-gradient-to-br from-[#0041C0] to-[#002F6C] rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg mt-2">
                    <MessageSquare size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug font-heading">Introduce Yourself</h3>
                  <p className="text-xs text-gray-500 mt-1.5 mb-5 leading-relaxed">
                    Please provide your contact details to proceed.
                  </p>

                  <form onSubmit={handleOnboardingSubmit} className="space-y-4 text-left">
                    <div>
                      <label className={labelClass}>Your Full Name</label>
                      <input required type="text" placeholder="e.g. Rajesh Kumar" value={userName}
                        onChange={(e) => setUserName(e.target.value)} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Email Address</label>
                      <input required type="email" placeholder="e.g. rajesh@company.com" value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Contact Mobile (Optional)</label>
                      <input type="tel" placeholder="e.g. 9876543210" value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value)} className={inputClass} />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#0041C0] to-[#002F6C] text-white py-3 rounded-xl text-xs font-bold hover:opacity-90 transition-opacity shadow-md mt-2"
                    >
                      Start Chatting →
                    </button>

                    <button
                      type="button"
                      onClick={handleSkipOnboarding}
                      className="text-gray-400 hover:text-gray-600 text-[11px] font-medium transition-colors mt-2 block mx-auto underline cursor-pointer"
                    >
                      Skip for now
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

        ) : menuState === "menu" ? (
          /* ── MAIN MENU ─────────────────────────────────────── */
          <div className={`flex flex-col items-center justify-center bg-transparent ${isFullScreen ? "py-8 px-4 gap-6 pb-52" : "pt-14 pb-20 px-4 gap-4"} min-h-full max-w-3xl mx-auto w-full relative`}>
            {/* Back to Onboarding Arrow */}
            <button
              onClick={() => {
                setIsOnboarded(false);
                setOnboardingStep(1);
              }}
              className="absolute top-4 left-4 p-1.5 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              title="Back to role selection"
              aria-label="Back to onboarding"
            >
              <ArrowLeft size={20} />
            </button>

            {/* Wordmark & tagline */}
            <div className="flex flex-col items-center justify-center text-center">
              <p className="text-[#0041C0] font-heading font-extrabold text-[52px] leading-none tracking-tight">ARC</p>
              <p className="text-[11px] text-gray-500 font-extrabold tracking-normal mt-2">
                Solutions Assistant
              </p>
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-450 font-extrabold tracking-normal mt-1">
                <span>by</span>
                <Logo className="text-[#0041C0]" size={18} />
                <span className="font-heading font-bold text-gray-600">PIDEIN</span>
              </div>
            </div>

            {/* Plain welcome message text (No card background) */}
            <div className="text-center w-full">
              <p className="text-base md:text-lg font-bold text-gray-800 leading-snug">
                Hello{userName.trim() ? ` ${userName.trim()}` : ""}! How can I help you today?
              </p>
            </div>

            {/* Chat Option */}
            <div className="w-full">
              {renderChatInput()}
            </div>

            {/* Speak with a Specialist */}
            <button
              onClick={() => handleAction("speak_specialist")}
              className="w-fit flex items-center justify-center gap-2 bg-gradient-to-r from-[#0041C0] to-[#002F6C] text-white hover:opacity-95 shadow-sm transition-all duration-200 active:scale-[0.99] py-2 px-4 rounded-xl text-xs font-bold"
            >
              <MessageSquare size={14} />
              <span>Speak with a Specialist</span>
            </button>

            {/* Suggestion Chips */}
            <div className="w-full">
              <SuggestionChips
                suggestions={PERSONA_CHIPS[userType as string] ?? PERSONA_CHIPS.default}
                onSelect={handleSuggestionSelect}
                isFullScreen={false}
              />
            </div>
          </div>

        ) : (
          /* ── CHAT / INTERACTIVE SCREENS ───────────────────── */
          <div className="max-w-3xl mx-auto px-4 pt-2 w-full pb-6">
            <button
              onClick={() => setMenuState("menu")}
              className="p-1 text-gray-500 hover:text-[#0041C0] transition-colors mb-2 cursor-pointer inline-flex items-center"
              title="Back to Main Menu"
              aria-label="Back to Main Menu"
            >
              <ArrowLeft size={20} />
            </button>

            {/* ── EXPLORE PRODUCTS ───────────────────────────── */}
            {menuState === "explore_products" && (
              <div className="my-2 w-full">
                <h3 className="font-bold text-gray-900 text-base mb-3.5 font-heading">Explore PIDEIN Solutions</h3>
                <div className={`grid gap-3 ${isFullScreen ? "grid-cols-3" : "grid-cols-2"}`}>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <div
                      key={cat.name}
                      className="bg-white/80 backdrop-blur-md border border-gray-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between hover:border-[#0041C0] hover:shadow-md transition-all group"
                    >
                      <div>
                        <h4 className="font-bold text-xs text-gray-900 leading-tight">{cat.name}</h4>
                        <p className="text-[10px] text-gray-500 mt-1.5 leading-snug">{cat.desc}</p>
                      </div>
                      <div className="mt-4 flex flex-col gap-1.5">
                        <a
                          href={cat.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center bg-[#0041C0] text-white py-1.5 rounded-lg text-[10px] font-bold hover:bg-[#002F6C] transition-colors"
                        >
                          Learn more
                        </a>
                        <button
                          onClick={() => {
                            setMenuState("chat");
                            sendMessage(cat.query, userName);
                          }}
                          className="w-full text-center bg-white/60 border border-gray-200 text-gray-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-[#0041C0]/10 hover:border-[#0041C0]/40 hover:text-[#0041C0] transition-colors"
                        >
                          Ask ARC
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-2xl border border-dashed border-gray-200 text-center bg-white/60 backdrop-blur-sm">
                  <p className="text-[11px] text-gray-600 font-semibold">
                    Need a personalised recommendation?
                    <button
                      onClick={() => {
                        setMenuState("chat");
                        sendMessage("I need help choosing the right PIDEIN industrial solution for my requirement. Please ask me clarifying questions to find the best fit.", userName);
                      }}
                      className="text-[#0041C0] font-bold hover:underline mx-1.5"
                    >
                      Chat with ARC
                    </button>
                    for expert guidance!
                  </p>
                </div>
              </div>
            )}

            {/* ── TECHNICAL SUPPORT ──────────────────────────── */}
            {menuState === "technical_support" && (
              <div className="my-4 max-w-md w-full mx-auto bg-white/85 backdrop-blur-md rounded-2xl border border-gray-200 shadow-2xl p-5">
                <div className="flex border-b border-gray-200 mb-4 pb-0.5">
                  <button
                    onClick={() => setServiceTab("raise")}
                    className={`flex-1 pb-2 font-bold text-xs border-b-2 text-center transition-colors ${serviceTab === "raise" ? "border-[#0041C0] text-[#0041C0]" : "border-transparent text-gray-400"}`}
                  >
                    Raise Ticket
                  </button>
                  <button
                    onClick={() => { setServiceTab("track"); setTrackingResults(null); }}
                    className={`flex-1 pb-2 font-bold text-xs border-b-2 text-center transition-colors ${serviceTab === "track" ? "border-[#0041C0] text-[#0041C0]" : "border-transparent text-gray-400"}`}
                  >
                    Track Tickets
                  </button>
                  <button
                    onClick={() => {
                      setMenuState("chat");
                      appendAssistantMessage("**PIDEIN DIY Troubleshooting Guides**\n\nSelect a topic below or type your issue:\n\n• **Equipment Not Powering On**\n• **HVAC Underperforming**\n• **Automation Line Fault**\n• **Automotive Component Issue**");
                    }}
                    className="flex-1 pb-2 font-bold text-xs border-b-2 border-transparent text-gray-400 text-center hover:text-[#0041C0] transition-colors"
                  >
                    DIY Guides
                  </button>
                </div>

                {serviceTab === "raise" ? (
                  <form onSubmit={handleServiceSubmit} className="space-y-3">
                    <div className="flex items-center gap-1.5 text-[#0041C0] font-bold text-[11px] tracking-normal mb-1">
                      <Wrench size={14} />
                      <span>Raise a Support Ticket</span>
                    </div>
                    {[
                      { label: "Your Full Name", key: "name", type: "text", placeholder: "Rajesh Kumar", required: true },
                      { label: "Contact Mobile", key: "phone", type: "tel", placeholder: "9876543210", required: true },
                      { label: "Email Address", key: "email", type: "email", placeholder: "rajesh@company.com", required: false },
                      { label: "Serial Number (if available)", key: "serialNo", type: "text", placeholder: "e.g. PID-FA-884729", required: false },
                    ].map((f) => (
                      <div key={f.key}>
                        <label className={labelClass}>{f.label}</label>
                        <input
                          required={f.required}
                          type={f.type}
                          placeholder={f.placeholder}
                          className={inputClass}
                          value={(serviceForm as any)[f.key]}
                          onChange={(e) => setServiceForm({ ...serviceForm, [f.key]: e.target.value })}
                        />
                      </div>
                    ))}
                    <div>
                      <label className={labelClass}>Product</label>
                      <select
                        required
                        className={inputClass}
                        value={serviceForm.product}
                        onChange={(e) => setServiceForm({ ...serviceForm, product: e.target.value })}
                      >
                        <option value="">-- Select Product --</option>
                        {PIDEIN_PRODUCTS.map((p) => (
                          <option key={p.model} value={p.name}>{p.name}</option>
                        ))}
                        <option value="Other PIDEIN Solution">Other PIDEIN Solution</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Describe the Issue</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="e.g. Controller not responding after reboot"
                        className={`${inputClass} resize-none`}
                        value={serviceForm.issue}
                        onChange={(e) => setServiceForm({ ...serviceForm, issue: e.target.value })}
                      />
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button type="submit" className={primaryBtn}>Submit Ticket</button>
                      <button type="button" onClick={() => setMenuState("menu")} className={secondaryBtn}>Cancel</button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 text-[#0041C0] font-bold text-[11px] tracking-normal">
                      <Search size={14} />
                      <span>Track Support Tickets</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        placeholder="Enter 10-digit mobile number"
                        className="flex-1 bg-white/80 border border-gray-200 text-gray-800 placeholder-gray-400 rounded-lg p-2 text-xs outline-none focus:border-[#0041C0]"
                        value={trackPhoneInput}
                        onChange={(e) => setTrackPhoneInput(e.target.value)}
                      />
                      <button
                        onClick={() => setTrackingResults(serviceTickets.filter((t) => t.phone === trackPhoneInput.trim()))}
                        className="bg-[#0041C0] text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-[#002F6C]"
                      >
                        Search
                      </button>
                    </div>

                    {trackingResults !== null && (
                      <div className="space-y-2.5 max-h-60 overflow-y-auto pt-1">
                        {trackingResults.length === 0 ? (
                          <p className="text-xs text-gray-400 text-center py-4">No tickets found for this number.</p>
                        ) : (
                          trackingResults.map((ticket) => (
                            <div key={ticket.id} className="border border-gray-200 rounded-xl p-3.5 bg-white/80 shadow-sm relative backdrop-blur-sm">
                              <span className="absolute top-2.5 right-2.5 bg-[#0041C0]/10 text-[#0041C0] text-[9px] px-2 py-0.5 rounded-full font-extrabold border border-[#0041C0]/20">
                                {ticket.status}
                              </span>
                              <p className="font-extrabold text-[10px] text-gray-400">TICKET: {ticket.id}</p>
                              <h4 className="font-bold text-xs text-gray-900 mt-1">{ticket.product}</h4>
                              <p className="text-[11px] text-gray-600 mt-1"><strong>Issue:</strong> {ticket.issue}</p>
                              <p className="text-[10px] text-gray-400 mt-0.5">Raised: {ticket.dateCreated}</p>
                              <button
                                onClick={() => {
                                  const updated = serviceTickets.filter((t) => t.id !== ticket.id);
                                  setServiceTickets(updated);
                                  localStorage.setItem("pidein_service_tickets", JSON.stringify(updated));
                                  setTrackingResults(updated.filter((t) => t.phone === trackPhoneInput.trim()));
                                }}
                                className="mt-2 text-[10px] text-[#00B8D4] hover:opacity-80 font-bold hover:underline"
                              >
                                Cancel Ticket
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ── REQUEST A QUOTE ────────────────────────────── */}
            {menuState === "request_quote" && (
              <div className="my-4 max-w-md w-full mx-auto bg-white/85 backdrop-blur-md rounded-2xl border border-gray-200 shadow-2xl p-5">
                <div className="flex items-center gap-2 text-[#0041C0] font-bold text-[11px] tracking-normal mb-4 border-b border-gray-200 pb-2">
                  <FileText size={16} />
                  <span>Request a Quote</span>
                </div>
                <form onSubmit={handleQuoteSubmit} className="space-y-3">
                  {[
                    { label: "Your Full Name", key: "name", type: "text", placeholder: "Rajesh Kumar", required: true },
                    { label: "Company Name", key: "company", type: "text", placeholder: "TechNet Solutions Pvt. Ltd.", required: true },
                    { label: "Email Address", key: "email", type: "email", placeholder: "rajesh@company.com", required: true },
                    { label: "Contact Mobile", key: "phone", type: "tel", placeholder: "9876543210", required: false },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className={labelClass}>{f.label}</label>
                      <input
                        required={f.required}
                        type={f.type}
                        placeholder={f.placeholder}
                        className={inputClass}
                        value={(quoteForm as any)[f.key]}
                        onChange={(e) => setQuoteForm({ ...quoteForm, [f.key]: e.target.value })}
                      />
                    </div>
                  ))}
                  <div>
                    <label className={labelClass}>Solution of Interest</label>
                    <select
                      required
                      className={inputClass}
                      value={quoteForm.product}
                      onChange={(e) => setQuoteForm({ ...quoteForm, product: e.target.value })}
                    >
                      <option value="">-- Select Solution Category --</option>
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c.key} value={c.name}>{c.name}</option>
                      ))}
                      <option value="Multiple Solutions">Multiple Solutions (specify below)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Estimated Quantity</label>
                    <input
                      type="text"
                      placeholder="e.g. 50 units"
                      className={inputClass}
                      value={quoteForm.quantity}
                      onChange={(e) => setQuoteForm({ ...quoteForm, quantity: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Project Timeline</label>
                    <input
                      type="text"
                      placeholder="e.g. Q3 2026 deployment"
                      className={inputClass}
                      value={quoteForm.timeline}
                      onChange={(e) => setQuoteForm({ ...quoteForm, timeline: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Additional Requirements</label>
                    <textarea
                      rows={3}
                      placeholder="Describe your use case, specific requirements, deployment environment..."
                      className={`${inputClass} resize-none`}
                      value={quoteForm.requirements}
                      onChange={(e) => setQuoteForm({ ...quoteForm, requirements: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button type="submit" className={primaryBtn}>Submit Quote Request</button>
                    <button type="button" onClick={() => setMenuState("menu")} className={secondaryBtn}>Cancel</button>
                  </div>
                </form>
              </div>
            )}

            {/* ── ORDER TRACKING ───────────────────────────── */}
            {menuState === "order_tracking" && (
              <div className="my-4 max-w-md w-full mx-auto bg-white/85 backdrop-blur-md rounded-2xl border border-gray-200 shadow-2xl p-5">
                <div className="flex items-center gap-1.5 text-[#0041C0] font-bold text-[11px] tracking-normal mb-4 border-b border-gray-200 pb-2">
                  <Package size={16} />
                  <span>Order Tracking</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Order ID / PO Number</label>
                    <div className="flex gap-2">
                      <input type="text" placeholder="e.g. PID-ORD-10492" className="flex-1 bg-white/80 border border-gray-200 rounded-lg p-2 text-xs outline-none focus:border-[#0041C0] text-gray-800 placeholder-gray-400" />
                      <button className="bg-[#0041C0] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#002F6C] shadow-sm transition-colors">
                        Track
                      </button>
                    </div>
                  </div>
                  <div className="bg-white/60 border border-dashed border-gray-200 p-4 rounded-xl text-center">
                     <p className="text-xs text-gray-500">Enter your order details above to view real-time shipping and fulfillment status.</p>
                  </div>
                </div>
              </div>
            )}

            {/* ── WARRANTY & AFTER-SALES SERVICE ────────────── */}
            {menuState === "warranty_service" && (
              <div className="my-4 max-w-md w-full mx-auto bg-white/85 backdrop-blur-md rounded-2xl border border-gray-200 shadow-2xl p-5">
                <div className="flex items-center gap-1.5 text-[#0041C0] font-bold text-[11px] tracking-normal mb-4 border-b border-gray-200 pb-2">
                  <ShieldAlert size={16} />
                  <span>Warranty & After-Sales Service</span>
                </div>
                <div className="bg-gradient-to-r from-[#0041C0]/10 to-[#00B8D4]/10 border border-gray-200 rounded-xl p-3.5 mb-4">
                  <p className="text-xs text-gray-600 leading-relaxed">
                    <strong>PIDEIN After-Sales Commitment</strong>: PIDEIN solutions come with a <strong>3-year warranty</strong> covering manufacturing defects. Our service team ensures fast turnaround on claims, repairs, and replacements.
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      title: "Warranty Claim",
                      desc: "File a claim for a defective or non-functional unit",
                      action: () => {
                        setMenuState("chat");
                        appendAssistantMessage(
                          "**Warranty Claim Process**\n\n" +
                          "To file a warranty claim for a defective PIDEIN unit, please have the following ready:\n\n" +
                          "1. **Product Serial Number** (found on the unit label)\n" +
                          "2. **Purchase Invoice / GST Invoice**\n" +
                          "3. **Description of the defect**\n" +
                          "4. **Purchase Date** (must be within warranty period)\n\n" +
                          "**Next Step:** Raise a support ticket via **Technical Support** in the menu with subject line: `WARRANTY CLAIM: [Serial No]`.\n\n" +
                          "Our team will respond within **1 business day** and arrange unit inspection or replacement as applicable."
                        );
                      }
                    },
                    {
                      title: "Repair Request",
                      desc: "Send a unit in for servicing or out-of-warranty repair",
                      action: () => {
                        setMenuState("chat");
                        appendAssistantMessage(
                          "**Repair & Servicing Request**\n\n" +
                          "For units requiring physical repair (in-warranty or out-of-warranty):\n\n" +
                          "1. Raise a **Technical Support** ticket with issue details and serial number.\n" +
                          "2. Our logistics team will arrange a **pick-up or drop-off** at our nearest service centre.\n" +
                          "3. A **repair estimate** will be shared for out-of-warranty units before any work begins.\n" +
                          "4. Standard repair turnaround is **5–10 business days**.\n\n" +
                          "For urgent cases, contact your Account Manager or raise a ticket via **Technical Support**."
                        );
                      }
                    },
                    {
                      title: "Replacement of Defective Unit",
                      desc: "Request a replacement for a DOA or critically faulty device",
                      action: () => {
                        setMenuState("chat");
                        appendAssistantMessage(
                          "**Unit Replacement Policy**\n\n" +
                          "PIDEIN offers replacements in the following cases:\n\n" +
                          "• **Dead on Arrival (DOA)**: Reported within **30 days** of purchase: immediate replacement dispatched.\n" +
                          "• **Critical Hardware Failure**: Within warranty period, the unit is inspected and replaced if repair is not feasible.\n" +
                          "• **Repeated Failures**: Same unit repaired 2+ times is eligible for replacement at PIDEIN's discretion.\n\n" +
                          "**To initiate a replacement request:**\n" +
                          "Raise a support ticket via **Technical Support** with subject `REPLACEMENT REQUEST: [Serial No]` and attach a copy of your purchase invoice.\n\n" +
                          "Our after-sales team will process your request within **2 business days**."
                        );
                      }
                    },
                  ].map((item, i) => (
                    <button key={i} onClick={item.action} className="w-full text-left bg-white/70 backdrop-blur-md border border-gray-200 p-3 rounded-xl hover:border-[#0041C0] hover:bg-[#0041C0]/5 transition-all flex justify-between items-center gap-3 group">
                      <div className="flex items-start gap-2.5">
                        <div>
                          <h4 className="font-bold text-xs text-gray-900">{item.title}</h4>
                          <p className="text-[10px] text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-gray-300 group-hover:text-[#0041C0] shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200 text-center">
                  <p className="text-[10px] text-gray-500">
                    Need help? Raise a ticket via{" "}
                    <button onClick={() => setMenuState("technical_support")} className="font-bold text-[#0041C0] hover:underline">Technical Support</button>.
                  </p>
                </div>
              </div>
            )}

            {/* ── SPEAK WITH A SPECIALIST ──────────────────────── */}
            {menuState === "speak_specialist" && (
              <div className="my-4 max-w-md w-full mx-auto bg-white/85 backdrop-blur-md rounded-2xl border border-gray-200 shadow-2xl p-5">
                <div className="flex items-center gap-2 text-[#0041C0] font-bold text-[11px] tracking-normal mb-4 border-b border-gray-200 pb-2">
                  <MessageSquare size={16} />
                  <span>Speak with a Specialist</span>
                </div>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Connect with the right PIDEIN team for sales and procurement enquiries, technical support, partnership and OEM discussions, or leadership engagement.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { icon: <Tag size={18} />, label: "Sales & Procurement", desc: "Enquire about our solutions and request a quote", href: "https://industry.panasonic.eu/" },
                    { icon: <Wrench size={18} />, label: "Support", desc: "Get in touch with our Technical Support team", href: "https://industry.panasonic.eu/" },
                    { icon: <FileText size={18} />, label: "Partnership & OEM", desc: "Explore partnership and OEM collaboration", href: "https://industry.panasonic.eu/" },
                    { icon: <Building2 size={18} />, label: "Leadership", desc: "Connect with our leadership team", href: "https://industry.panasonic.eu/" },
                  ].map((item, i) => (
                    <a key={i} href={item.href} target="_blank" rel="noopener noreferrer"
                      className="flex flex-col justify-between bg-white/70 border border-gray-200 rounded-xl px-3.5 py-3 hover:border-[#0041C0]/60 hover:bg-[#0041C0]/5 transition-all group min-h-[104px]">
                      <div>
                        <div className="bg-[#0041C0]/10 text-[#0041C0] w-fit flex items-center justify-center p-1.5 rounded-lg mb-2">
                          {item.icon}
                        </div>
                        <p className="text-xs text-gray-900 font-bold">{item.label}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5 leading-snug">{item.desc}</p>
                      </div>
                      <ChevronRight size={16} className="text-[#0041C0] mt-2 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  ))}
                </div>

                <div className="mt-4 pt-3.5 border-t border-gray-200">
                  <p className="text-[10px] text-gray-400 font-medium tracking-normal mb-1.5">Get in Touch</p>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    For office locations and regional contact details, please visit{" "}
                    <a href="https://industry.panasonic.eu/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0041C0] hover:underline">
                      industry.panasonic.eu
                    </a>{" "}
                    or submit an enquiry through the links above.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200 text-center">
                  <p className="text-[10px] text-gray-400">Our specialists typically respond within one business day</p>
                </div>
              </div>
            )}

            {/* ── REGULAR CHAT MESSAGES ──────────────────────── */}
            {menuState === "chat" && (
              <>
                {messages.map((msg: any) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
                {isLoading && <TypingIndicator />}
              </>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* ── SUGGESTION CHIPS ───────────────────────────────── */}


      {/* ── INPUT AREA ─────────────────────────────────────── */}
      {isOnboarded && menuState !== "menu" && (
        <div className="bg-transparent px-4 py-4 flex-shrink-0">
          <div className="max-w-3xl mx-auto w-full flex flex-col gap-3">

            {/* Speak with a Specialist */}
            <button
              onClick={() => handleAction("speak_specialist")}
              className="self-center w-fit flex items-center justify-center gap-2 bg-gradient-to-r from-[#0041C0] to-[#002F6C] text-white hover:opacity-95 shadow-sm transition-all duration-200 active:scale-[0.99] py-2 px-4 rounded-xl text-xs font-bold"
            >
              <MessageSquare size={14} />
              <span>Speak with a Specialist</span>
            </button>

            {renderChatInput()}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MENU TILE COMPONENT ─────────────────────────────────────────────────────

function MenuTile({
  icon, title, onClick, accent = false
}: {
  icon: React.ReactNode;
  title: string;
  onClick: () => void;
  accent?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-2.5 p-3.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98] border text-center ${
        accent
          ? "bg-[#00B8D4]/10 border-[#00B8D4]/30 hover:bg-[#00B8D4]/20 text-gray-800"
          : "bg-white/80 border-gray-200 hover:bg-white hover:border-[#0041C0]/30 text-gray-800"
      } backdrop-blur-sm w-full`}
    >
      <div className="bg-[#0041C0]/10 text-[#0041C0] flex items-center justify-center p-2.5 rounded-xl">
        {icon}
      </div>
      <p className="font-semibold text-[10px] leading-tight text-gray-800">{title}</p>
    </button>
  );
}
