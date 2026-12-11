import React, { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  TrendingUp, 
  BarChart, 
  Currency, 
  Bitcoin, 
  Zap, 
  Shield, 
  Globe, 
  Code 
} from "lucide-react";

const tradingPrograms = [
  {
    id: "stock-market",
    title: "Stock Market Trading",
    description: "Master the art of trading stocks with strategies for long-term wealth creation.",
    icon: TrendingUp,
    date: "May 10, 2025",
    slug: "stock-market",
    bgImage: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "forex-trading",
    title: "Forex Trading Mastery",
    description: "Learn to trade global currencies and capitalize on market volatility.",
    icon: Currency,
    date: "May 15, 2025",
    slug: "forex-trading",
    bgImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236aa?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "options-trading",
    title: "Options Trading Bootcamp",
    description: "Unlock the potential of options with advanced hedging and leverage techniques.",
    icon: BarChart,
    date: "May 20, 2025",
    slug: "options-trading",
    bgImage: "https://images.unsplash.com/photo-1614029951507-66c121c96343?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "crypto-trading",
    title: "Crypto Trading Essentials",
    description: "Navigate the volatile crypto market with confidence and precision.",
    icon: Bitcoin,
    date: "May 25, 2025",
    slug: "crypto-trading",
    bgImage: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "futures-trading",
    title: "Futures Trading Intensive",
    description: "Trade commodities and indices with expert futures strategies.",
    icon: Globe,
    date: "June 01, 2025",
    slug: "futures-trading",
    bgImage: "https://images.unsplash.com/photo-1468254095679-bbcbb84a88cf?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "algorithmic-trading",
    title: "Algorithmic Trading",
    description: "Build automated trading systems using cutting-edge algorithms.",
    icon: Code,
    date: "June 05, 2025",
    slug: "algorithmic-trading",
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "technical-analysis",
    title: "Technical Analysis Mastery",
    description: "Analyze charts and indicators to predict market movements.",
    icon: Zap,
    date: "June 10, 2025",
    slug: "technical-analysis",
    bgImage: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "risk-management",
    title: "Risk Management in Trading",
    description: "Protect your capital with proven risk management techniques.",
    icon: Shield,
    date: "June 15, 2025",
    slug: "risk-management",
    bgImage: "https://images.unsplash.com/photo-1551288049-b1f3a0a80c95?q=80&w=1920&auto=format&fit=crop",
  },
];

const Trading = () => {
  const tickerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Stock ticker animation
  useEffect(() => {
    const ticker = tickerRef.current;
    if (ticker) {
      const scrollWidth = ticker.scrollWidth;
      ticker.style.setProperty("--scroll-width", `${scrollWidth}px`);
    }
  }, []);

  // Trading chart animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Trading chart data
    const dataPoints = 100;
    const data = Array.from({ length: dataPoints }, (_, i) => {
      const base = Math.random() * 50 + 50;
      const noise = Math.sin(i / 5) * 10 + (Math.random() - 0.5) * 15;
      return base + noise;
    });

    // Candlestick data
    const candlesticks = Array.from({ length: 20 }, (_, i) => {
      const open = Math.random() * 50 + 50;
      const close = open + (Math.random() - 0.5) * 10;
      const high = Math.max(open, close) + Math.random() * 5;
      const low = Math.min(open, close) - Math.random() * 5;
      return { open, high, low, close };
    });

    let animationFrameId: number;
    let time = 0;

    const draw = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw grid lines
      ctx.strokeStyle = 'rgba(200, 200, 200, 0.2)';
      ctx.lineWidth = 1;
      
      // Horizontal grid lines
      for (let i = 0; i < 5; i++) {
        const y = (canvas.height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Vertical grid lines
      for (let i = 0; i < 10; i++) {
        const x = (canvas.width / 10) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Draw animated price line
      ctx.strokeStyle = '#4CAF50';
      ctx.lineWidth = 2;
      ctx.beginPath();

      const currentData = [...data];
      // Add new random point and remove oldest
      const newPoint = currentData[currentData.length - 1] + (Math.random() - 0.5) * 5;
      currentData.push(Math.max(30, Math.min(120, newPoint)));
      if (currentData.length > dataPoints) currentData.shift();

      // Scale data to canvas height
      const maxVal = Math.max(...currentData);
      const minVal = Math.min(...currentData);
      const range = maxVal - minVal || 1;

      currentData.forEach((value, i) => {
        const x = (i / (currentData.length - 1)) * canvas.width;
        const y = canvas.height - ((value - minVal) / range) * canvas.height * 0.8 - canvas.height * 0.1;
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      ctx.stroke();

      // Draw candlesticks
      const candleWidth = canvas.width / candlesticks.length / 2;
      candlesticks.forEach((candle, i) => {
        const x = (i / candlesticks.length) * canvas.width + candleWidth;
        const openY = canvas.height - ((candle.open - minVal) / range) * canvas.height * 0.8 - canvas.height * 0.1;
        const closeY = canvas.height - ((candle.close - minVal) / range) * canvas.height * 0.8 - canvas.height * 0.1;
        const highY = canvas.height - ((candle.high - minVal) / range) * canvas.height * 0.8 - canvas.height * 0.1;
        const lowY = canvas.height - ((candle.low - minVal) / range) * canvas.height * 0.8 - canvas.height * 0.1;

        // Draw wick
        ctx.strokeStyle = candle.close >= candle.open ? '#4CAF50' : '#F44336';
        ctx.beginPath();
        ctx.moveTo(x, highY);
        ctx.lineTo(x, lowY);
        ctx.stroke();

        // Draw candle body
        ctx.fillStyle = candle.close >= candle.open ? 'rgba(76, 175, 80, 0.7)' : 'rgba(244, 67, 54, 0.7)';
        ctx.fillRect(
          x - candleWidth,
          Math.min(openY, closeY),
          candleWidth * 2,
          Math.abs(closeY - openY)
        );
      });

      // Draw moving average line
      const maPeriod = 10;
      if (currentData.length >= maPeriod) {
        ctx.strokeStyle = 'rgba(33, 150, 243, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        for (let i = maPeriod - 1; i < currentData.length; i++) {
          const slice = currentData.slice(i - maPeriod + 1, i + 1);
          const average = slice.reduce((sum, val) => sum + val, 0) / slice.length;
          const x = (i / (currentData.length - 1)) * canvas.width;
          const y = canvas.height - ((average - minVal) / range) * canvas.height * 0.8 - canvas.height * 0.1;
          
          if (i === maPeriod - 1) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
      }

      // Draw volume bars at bottom
      ctx.fillStyle = 'rgba(120, 120, 120, 0.3)';
      const volumeData = currentData.map((val, i) => 
        Math.abs(val - (i > 0 ? currentData[i - 1] : val)) * 5
      );
      const maxVolume = Math.max(...volumeData) || 1;
      
      volumeData.forEach((vol, i) => {
        const x = (i / (currentData.length - 1)) * canvas.width;
        const width = canvas.width / currentData.length;
        const height = (vol / maxVolume) * (canvas.height * 0.2);
        ctx.fillRect(x, canvas.height - height, width, height);
      });

      time += 0.05;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        {/* Hero Section with Trading Chart Animation */}
        <div className="relative py-20 bg-gray-900 overflow-hidden">
          {/* Trading Chart Canvas */}
          <canvas 
            ref={canvasRef}
            className="absolute inset-0 w-full h-full opacity-20"
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 animate-fade-in">
              <span className="gradient-text bg-gradient-to-r from-empower-red to-empower-green">
                Trading Mastery Programs
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in-up">
              Become a confident trader with our expert-led training programs designed for success in global markets.
            </p>
            <Button
              asChild
              className="btn-cta text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all bg-empower-red text-white hover:bg-empower-red/90"
            >
              <Link to="/apply">Start Trading Today</Link>
            </Button>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-empower-red/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-empower-green/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Stock Ticker Bar */}
        <div className="bg-gray-800 text-white py-3 overflow-hidden">
          <div
            ref={tickerRef}
            className="ticker flex space-x-8 whitespace-nowrap animate-ticker"
          >
            <span>SPY 452.35 (+1.25%) ↑</span>
            <span>TSLA 185.67 (-0.87%) ↓</span>
            <span>USD/EUR 0.9245 (+0.45%) ↑</span>
            <span>BTC/USD 63,245 (+2.13%) ↑</span>
            <span>AAPL 192.08 (+0.92%) ↑</span>
            <span>AMZN 178.34 (-0.56%) ↓</span>
            <span>MSFT 420.45 (+1.12%) ↑</span>
            <span>GOOGL 156.78 (+0.34%) ↑</span>
            <span>NFLX 612.90 (-1.23%) ↓</span>
            <span>NVDA 890.56 (+3.45%) ↑</span>
            <span>SPY 452.35 (+1.25%) ↑</span>
            <span>TSLA 185.67 (-0.87%) ↓</span>
            <span>USD/EUR 0.9245 (+0.45%) ↑</span>
            <span>BTC/USD 63,245 (+2.13%) ↑</span>
            <span>AAPL 192.08 (+0.92%) ↑</span>
            <span>AMZN 178.34 (-0.56%) ↓</span>
            <span>MSFT 420.45 (+1.12%) ↑</span>
            <span>GOOGL 156.78 (+0.34%) ↑</span>
            <span>NFLX 612.90 (-1.23%) ↓</span>
            <span>NVDA 890.56 (+3.45%) ↑</span>
          </div>
        </div>

        {/* Trading Programs Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Top Trading Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tradingPrograms.map((program) => (
              <Card
                key={program.id}
                className="relative overflow-hidden border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white group"
              >
                {/* Ticker-like Price Indicator */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-empower-red to-empower-green opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardHeader className="p-6 relative">
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-empower-red w-12 h-12 rounded-full flex items-center justify-center shadow-md">
                      <program.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-gray-900 text-xl text-center font-bold">
                    {program.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="mb-2 text-gray-600 text-center">{program.description}</p>
                  <p className="text-gray-500 text-sm font-semibold text-center mb-4">
                    Starts: {program.date}
                  </p>
                  <div className="mt-6 flex justify-center">
                    <Link to="/apply">
                      <Button className="btn-cta bg-empower-red text-white hover:bg-empower-red/90 transition-all rounded-full px-6 py-2">
                        Apply Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-empower-red/10 to-empower-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </Card>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Why Trade with Empower?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Expert-led training by industry professionals",
                "Practical strategies for real-world trading",
                "Access to cutting-edge trading tools",
                "Flexible online and in-person classes",
                "Community support and mentorship",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className="bg-empower-red p-3 rounded-full mr-4">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-700 font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="bg-empower-red py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Master Trading?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Join our programs today and take control of your financial future.
            </p>
            <Button
              asChild
              className="btn-cta text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all bg-white text-empower-red hover:bg-gray-100"
            >
              <Link to="/apply">Enroll Now</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        .ticker {
          display: inline-flex;
          animation: ticker 20s linear infinite;
        }
        @keyframes ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-1 * var(--scroll-width) / 2));
          }
        }
      `}</style>
    </div>
  );
};

export default Trading;