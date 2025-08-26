import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Calculator, DollarSign, CreditCard, TrendingUp, CheckCircle, AlertCircle, Info } from "lucide-react";
import { SEOHead } from "@/components/seo-head";
import { useAnalyticsEvents } from "@/hooks/use-analytics";

interface FinancingOption {
  id: string;
  name: string;
  type: 'loan' | 'lease' | 'cash';
  apr: number;
  term: number;
  monthlyPayment: number;
  totalCost: number;
  downPayment: number;
  provider: string;
  features: string[];
  bestFor: string[];
  score: number;
}

interface CustomerProfile {
  vehiclePrice: number;
  creditScore: number;
  downPayment: number;
  monthlyBudget: number;
  preferredTerm: number;
  usage: string;
  taxBenefit: boolean;
}

export default function Financing() {
  const analytics = useAnalyticsEvents();
  const [profile, setProfile] = useState<CustomerProfile>({
    vehiclePrice: 8995,
    creditScore: 700,
    downPayment: 1000,
    monthlyBudget: 300,
    preferredTerm: 60,
    usage: 'personal',
    taxBenefit: false
  });

  const [recommendations, setRecommendations] = useState<FinancingOption[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "EVolution Personal Transportation Vehicle Financing",
    "description": "Comprehensive financing solutions for personal transportation vehicles with personalized recommendations and competitive rates",
    "url": "https://evolutionptv.com/financing",
    "provider": {
      "@type": "AutoDealer",
      "name": "EVolution Personal Transportation Vehicles",
      "url": "https://evolutionptv.com",
      "telephone": "+1-844-844-6638",
      "email": "sales@tigongolfcarts.com"
    },
    "serviceType": "Vehicle Financing",
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Electric Vehicle Financing Options",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Prime Auto Loan",
          "description": "Low-rate financing for qualified buyers",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "4.99",
            "priceCurrency": "USD",
            "unitText": "% APR"
          }
        },
        {
          "@type": "Offer", 
          "name": "Standard Auto Loan",
          "description": "Competitive rates for most credit profiles",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "6.99",
            "priceCurrency": "USD",
            "unitText": "% APR"
          }
        },
        {
          "@type": "Offer",
          "name": "Electric Vehicle Lease",
          "description": "Low monthly payments with lease option",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "199",
            "priceCurrency": "USD",
            "unitText": "per month"
          }
        }
      ]
    },
    "termsOfService": "https://evolutionmsv.com/terms-of-service",
    "featureList": [
      "Personalized financing recommendations",
      "Competitive interest rates",
      "Flexible terms from 24-84 months",
      "Same-day pre-approval",
      "No prepayment penalties",
      "Online application process"
    ],
    "financialProduct": {
      "@type": "LoanOrCredit",
      "name": "Electric Vehicle Financing",
      "description": "Specialized financing for medium speed vehicles",
      "loanType": "Auto Loan",
      "currency": "USD",
      "amount": {
        "@type": "MonetaryAmount",
        "minValue": 5000,
        "maxValue": 20000,
        "currency": "USD"
      },
      "interestRate": {
        "@type": "QuantitativeValue",
        "minValue": 4.99,
        "maxValue": 18.99,
        "unitText": "% APR"
      }
    }
  };

  const calculateFinancingOptions = () => {
    setIsCalculating(true);
    
    // Track financing calculator usage
    analytics.trackFinancingCalculator(
      profile.vehiclePrice, 
      0, // We'll update this with the actual monthly payment after calculation
      profile.creditScore.toString()
    );
    
    // Simulate API call delay
    setTimeout(() => {
      const options: FinancingOption[] = [];
      
      // Traditional Auto Loan Options
      const loanAmount = profile.vehiclePrice - profile.downPayment;
      
      // Excellent Credit (750+)
      if (profile.creditScore >= 750) {
        options.push({
          id: 'prime-loan',
          name: 'Prime Auto Loan',
          type: 'loan',
          apr: 4.99,
          term: profile.preferredTerm,
          monthlyPayment: calculateMonthlyPayment(loanAmount, 4.99, profile.preferredTerm),
          totalCost: profile.vehiclePrice + (calculateMonthlyPayment(loanAmount, 4.99, profile.preferredTerm) * profile.preferredTerm - loanAmount),
          downPayment: profile.downPayment,
          provider: 'Evolution Credit Union',
          features: ['No prepayment penalty', 'Same-day approval', 'Online account management'],
          bestFor: ['Excellent credit', 'Quick approval', 'Low interest'],
          score: calculateScore(profile, 4.99, profile.preferredTerm, loanAmount)
        });
      }
      
      // Good Credit (650-749)
      if (profile.creditScore >= 650) {
        const apr = profile.creditScore >= 750 ? 6.49 : 7.99;
        options.push({
          id: 'standard-loan',
          name: 'Standard Auto Loan',
          type: 'loan',
          apr: apr,
          term: profile.preferredTerm,
          monthlyPayment: calculateMonthlyPayment(loanAmount, apr, profile.preferredTerm),
          totalCost: profile.vehiclePrice + (calculateMonthlyPayment(loanAmount, apr, profile.preferredTerm) * profile.preferredTerm - loanAmount),
          downPayment: profile.downPayment,
          provider: 'MSV Financial Services',
          features: ['Flexible terms', '24/7 customer support', 'Gap insurance available'],
          bestFor: ['Good credit', 'Flexible payments', 'Additional protection'],
          score: calculateScore(profile, apr, profile.preferredTerm, loanAmount)
        });
      }
      
      // Fair Credit (580-649)
      if (profile.creditScore >= 580) {
        const apr = profile.creditScore >= 650 ? 9.99 : 12.99;
        options.push({
          id: 'fair-credit-loan',
          name: 'Fair Credit Auto Loan',
          type: 'loan',
          apr: apr,
          term: profile.preferredTerm,
          monthlyPayment: calculateMonthlyPayment(loanAmount, apr, profile.preferredTerm),
          totalCost: profile.vehiclePrice + (calculateMonthlyPayment(loanAmount, apr, profile.preferredTerm) * profile.preferredTerm - loanAmount),
          downPayment: profile.downPayment,
          provider: 'Alternative Auto Finance',
          features: ['Credit building opportunity', 'Competitive rates', 'Personal service'],
          bestFor: ['Building credit', 'Fair credit scores', 'Personal attention'],
          score: calculateScore(profile, apr, profile.preferredTerm, loanAmount)
        });
      }
      
      // MSV Business Lease - Always show as an option
      const leasePayment = (profile.vehiclePrice * 0.6) / profile.preferredTerm + (profile.vehiclePrice * 0.025 / 12);
      let leaseScore = calculateScore(profile, 2.5, profile.preferredTerm, profile.vehiclePrice * 0.6);
      // Boost score if business use or tax benefits selected
      if (profile.usage === 'business' || profile.taxBenefit) {
        leaseScore = Math.min(100, leaseScore + 15);
      }
      options.push({
        id: 'business-lease',
        name: 'MSV Business Lease',
        type: 'lease',
        apr: 2.5,
        term: profile.preferredTerm,
        monthlyPayment: leasePayment,
        totalCost: leasePayment * profile.preferredTerm + profile.downPayment,
        downPayment: profile.downPayment,
        provider: 'EVolution Business Solutions',
        features: ['Tax deductible', 'Lower monthly payments', 'Warranty included', 'Upgrade options'],
        bestFor: ['Business use', 'Tax benefits', 'Latest technology'],
        score: leaseScore
      });
      
      // Cash Option
      options.push({
        id: 'cash-purchase',
        name: 'Cash Purchase',
        type: 'cash',
        apr: 0,
        term: 0,
        monthlyPayment: 0,
        totalCost: profile.vehiclePrice,
        downPayment: profile.vehiclePrice,
        provider: 'Direct Purchase',
        features: ['No interest', 'Immediate ownership', 'No monthly payments', 'Cash discount eligible'],
        bestFor: ['No debt preference', 'Immediate ownership', 'Cost savings'],
        score: profile.vehiclePrice <= profile.downPayment * 10 ? 95 : 60
      });
      
      // Sort by score (best options first)
      options.sort((a, b) => b.score - a.score);
      
      setRecommendations(options);
      setShowResults(true);
      setIsCalculating(false);
    }, 1500);
  };

  const calculateMonthlyPayment = (principal: number, apr: number, months: number): number => {
    const monthlyRate = apr / 100 / 12;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  };

  const calculateScore = (profile: CustomerProfile, apr: number, term: number, amount: number): number => {
    let score = 100;
    
    const monthlyPayment = calculateMonthlyPayment(amount, apr, term);
    
    // Payment affordability (40% weight)
    const paymentRatio = monthlyPayment / profile.monthlyBudget;
    if (paymentRatio <= 0.8) score -= 0;
    else if (paymentRatio <= 1.0) score -= 10;
    else score -= 30;
    
    // Interest rate competitiveness (30% weight)
    if (apr <= 5) score -= 0;
    else if (apr <= 8) score -= 5;
    else if (apr <= 12) score -= 15;
    else score -= 25;
    
    // Term preference (20% weight)
    const termDiff = Math.abs(term - profile.preferredTerm);
    score -= termDiff * 0.5;
    
    // Credit score alignment (10% weight)
    if (profile.creditScore >= 750 && apr <= 6) score += 5;
    if (profile.creditScore < 650 && apr >= 10) score += 3;
    
    return Math.max(0, Math.min(100, score));
  };

  const getScoreColor = (score: number): string => {
    if (score >= 85) return "text-blue-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score: number): string => {
    if (score >= 85) return "Excellent Match";
    if (score >= 70) return "Good Match";
    if (score >= 55) return "Fair Match";
    return "Poor Match";
  };

  return (
    <>
      <SEOHead
        title="Medium Speed Vehicle Financing Calculator | EVolution MSV"
        description="Get personalized financing recommendations for your medium speed vehicle purchase. Compare loans, leases, and payment options with our intelligent financing calculator."
        keywords="medium speed vehicle financing, MSV loans, auto financing calculator, lease options, electric car payments"
        structuredData={structuredData}
        canonical="https://evolutionmsv.com/financing"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-ev-dark flex items-center justify-center">
                <Calculator className="mr-3" />
                Medium Speed Vehicle Financing Recommendation Engine
              </h1>
              <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                Get personalized financing recommendations based on your financial profile and preferences. 
                Find the best loan, lease, or payment option for your EVolution medium speed vehicle.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Form */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="mr-2" />
                    Your Financial Profile
                  </CardTitle>
                  <CardDescription>
                    Tell us about your situation to get personalized recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="vehiclePrice">Vehicle Price</Label>
                    <Input
                      id="vehiclePrice"
                      type="number"
                      value={profile.vehiclePrice}
                      onChange={(e) => setProfile({...profile, vehiclePrice: Number(e.target.value)})}
                      placeholder="8995"
                    />
                  </div>

                  <div>
                    <Label htmlFor="creditScore">Credit Score</Label>
                    <Select value={profile.creditScore.toString()} onValueChange={(value) => setProfile({...profile, creditScore: Number(value)})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select credit score range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="800">800+ (Excellent)</SelectItem>
                        <SelectItem value="750">750-799 (Very Good)</SelectItem>
                        <SelectItem value="700">700-749 (Good)</SelectItem>
                        <SelectItem value="650">650-699 (Fair)</SelectItem>
                        <SelectItem value="600">600-649 (Poor)</SelectItem>
                        <SelectItem value="550">Below 600 (Very Poor)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="downPayment">Down Payment</Label>
                    <Input
                      id="downPayment"
                      type="number"
                      value={profile.downPayment}
                      onChange={(e) => setProfile({...profile, downPayment: Number(e.target.value)})}
                      placeholder="1000"
                    />
                  </div>

                  <div>
                    <Label htmlFor="monthlyBudget">Monthly Budget</Label>
                    <Input
                      id="monthlyBudget"
                      type="number"
                      value={profile.monthlyBudget}
                      onChange={(e) => setProfile({...profile, monthlyBudget: Number(e.target.value)})}
                      placeholder="300"
                    />
                  </div>

                  <div>
                    <Label htmlFor="preferredTerm">Preferred Loan Term (months)</Label>
                    <Select value={profile.preferredTerm.toString()} onValueChange={(value) => setProfile({...profile, preferredTerm: Number(value)})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select term" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="36">36 months</SelectItem>
                        <SelectItem value="48">48 months</SelectItem>
                        <SelectItem value="60">60 months</SelectItem>
                        <SelectItem value="72">72 months</SelectItem>
                        <SelectItem value="84">84 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="usage">Primary Usage</Label>
                    <Select value={profile.usage} onValueChange={(value) => setProfile({...profile, usage: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select usage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Personal Use</SelectItem>
                        <SelectItem value="business">Business Use</SelectItem>
                        <SelectItem value="commercial">Commercial Use</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="taxBenefit"
                      checked={profile.taxBenefit}
                      onChange={(e) => setProfile({...profile, taxBenefit: e.target.checked})}
                      className="rounded"
                    />
                    <Label htmlFor="taxBenefit">Interested in tax benefits</Label>
                  </div>

                  <Button 
                    onClick={calculateFinancingOptions} 
                    className="w-full bg-white text-ev-blue hover:text-ev-orange border border-ev-blue"
                    disabled={isCalculating}
                  >
                    {isCalculating ? (
                      <>
                        <TrendingUp className="mr-2 h-4 w-4 animate-spin" />
                        Calculating...
                      </>
                    ) : (
                      <>
                        <Calculator className="mr-2 h-4 w-4" />
                        Get Recommendations
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Results */}
            <div className="lg:col-span-2">
              {!showResults ? (
                <Card className="h-full flex items-center justify-center">
                  <CardContent className="text-center py-16">
                    <Calculator className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">Ready to Find Your Perfect Financing?</h3>
                    <p className="text-gray-500">
                      Fill out your financial profile and get personalized recommendations tailored to your situation.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-6">
                  <div className="bg-white rounded-lg p-6 border">
                    <h2 className="text-2xl font-bold mb-4 flex items-center">
                      <TrendingUp className="mr-2" />
                      Your Personalized Recommendations
                    </h2>
                    <p className="text-gray-600 mb-4">
                      Based on your profile, we found {recommendations.length} financing options. 
                      Options are ranked by how well they match your needs.
                    </p>
                  </div>

                  {recommendations.map((option, index) => (
                    <Card key={option.id} className={`${index === 0 ? 'ring-2 ring-ev-blue' : ''}`}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="flex items-center">
                              {index === 0 && <CheckCircle className="mr-2 text-blue-500" />}
                              {option.name}
                              {index === 0 && <Badge className="ml-2 bg-ev-blue">Recommended</Badge>}
                            </CardTitle>
                            <CardDescription>{option.provider}</CardDescription>
                          </div>
                          <div className="text-right">
                            <div className={`text-2xl font-bold ${getScoreColor(option.score)}`}>
                              {option.score}%
                            </div>
                            <Badge variant={option.score >= 85 ? "default" : option.score >= 70 ? "secondary" : "destructive"}>
                              {getScoreBadge(option.score)}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <div className="text-2xl font-bold text-ev-blue">
                              ${option.monthlyPayment > 0 ? option.monthlyPayment.toFixed(0) : '0'}
                            </div>
                            <div className="text-sm text-gray-600">Monthly Payment</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <div className="text-2xl font-bold text-ev-blue">
                              {option.apr > 0 ? `${option.apr}%` : '0%'}
                            </div>
                            <div className="text-sm text-gray-600">APR</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <div className="text-2xl font-bold text-ev-blue">
                              ${option.totalCost.toFixed(0)}
                            </div>
                            <div className="text-sm text-gray-600">Total Cost</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center">
                              <CheckCircle className="mr-1 h-4 w-4 text-blue-500" />
                              Key Features
                            </h4>
                            <ul className="text-sm space-y-1">
                              {option.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center">
                                  <div className="w-1 h-1 bg-ev-blue rounded-full mr-2"></div>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Info className="mr-1 h-4 w-4 text-blue-500" />
                              Best For
                            </h4>
                            <ul className="text-sm space-y-1">
                              {option.bestFor.map((item, idx) => (
                                <li key={idx} className="flex items-center">
                                  <div className="w-1 h-1 bg-ev-blue rounded-full mr-2"></div>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {option.monthlyPayment > profile.monthlyBudget && (
                          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center">
                            <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                            <span className="text-sm text-yellow-800">
                              Monthly payment exceeds your stated budget of ${profile.monthlyBudget}
                            </span>
                          </div>
                        )}

                        <Separator className="my-4" />
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            Match Score: {option.score}%
                          </div>
                          <Progress value={option.score} className="flex-1 mx-4" />
                          <a
                            href="https://tigongolfcarts.com/apply-for-financing/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button variant="outline" size="sm">
                              Apply Now
                            </Button>
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Financing Partners Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Apply For MSV Financing
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose from our trusted financing partners to find the perfect solution for your Medium Speed Vehicle purchase. 
                Quick applications with competitive rates and flexible terms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Yard Card */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[5/3] overflow-hidden">
                  <img 
                    src="https://tigongolfcarts.com/wp-content/uploads/2024/08/Buy-Now-Pay-Later-With-Yard-Card-And-TIGON-Golf-Carts.jpg" 
                    alt="Yard Card Financing - Buy Now, Pay Later" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Get The Yard Card</h3>
                  <p className="text-gray-600 mb-4 flex-1">Buy Now, Pay Later With The Yard Card.*</p>
                  <a
                    href="https://finance.consumercreditapp.com/cc/landing/yard_card"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-ev-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Quick Apply →
                  </a>
                </div>
              </div>

              {/* Sheffield Financial */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[5/3] overflow-hidden">
                  <img 
                    src="https://tigongolfcarts.com/wp-content/uploads/2024/08/Sheffield-BBT-And-TIGON-Golf-Carts.jpg" 
                    alt="Sheffield Financial - Prequalify Now" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Prequalify Now!</h3>
                  <p className="text-gray-600 mb-4 flex-1">Get prequalify with no impact to your credit.*</p>
                  <a
                    href="https://prequalify.sheffieldfinancial.com/Apply/Dealer/56712?source=web"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-ev-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Quick Apply →
                  </a>
                </div>
              </div>

              {/* BLI Heartland */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[5/3] overflow-hidden">
                  <img 
                    src="https://tigongolfcarts.com/wp-content/uploads/2024/08/RENT-TO-OWN-Golf-Carts-BLI-Heartland-And-TIGON-Golf-Carts.jpg" 
                    alt="BLI Heartland - Rent To Own" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Rent To Own</h3>
                  <p className="text-gray-600 mb-4 flex-1">Helping Golf Cart Customers Achieve Ownership.*</p>
                  <a
                    href="https://blirentals.com/app/TIGON_GOLFCARTS_LLC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-ev-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Quick Apply →
                  </a>
                </div>
              </div>

              {/* DLL Financial Solutions */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[5/3] overflow-hidden">
                  <img 
                    src="https://tigongolfcarts.com/wp-content/uploads/2024/08/DLL-Financial-Solutions-And-TIGON-Golf-Carts.jpg" 
                    alt="DLL Financial Solutions" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">DLL Financial Solutions</h3>
                  <p className="text-gray-600 mb-4 flex-1">Get the lowest APR without hidden fees.*</p>
                  <a
                    href="https://applynow-cica-prd.dllgroup.com/?entityId=4&dealerCode=015639"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-ev-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Quick Apply →
                  </a>
                </div>
              </div>

              {/* Roadrunner Financial */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[5/3] overflow-hidden">
                  <img 
                    src="https://tigongolfcarts.com/wp-content/uploads/2024/08/Roadrunner-Financial-Octane-And-Tigon-Golf-Carts-1.jpg" 
                    alt="Roadrunner Financial Consumer Financing" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Consumer Financing</h3>
                  <p className="text-gray-600 mb-4 flex-1">Get Ready To Ride With Consumer Financing.</p>
                  <a
                    href="https://octane.co/flex/034170"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-ev-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Quick Apply →
                  </a>
                </div>
              </div>

              {/* Univest Capital */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[5/3] overflow-hidden">
                  <img 
                    src="https://tigongolfcarts.com/wp-content/uploads/2025/04/Univest-capital-2.jpg" 
                    alt="Univest Capital Business Financing" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">UNIVEST CAPITAL</h3>
                  <p className="text-gray-600 mb-4 flex-1">Customized a solution for your specific business needs</p>
                  <a
                    href="https://form.jotform.com/UnivestCapital/credit-application-bakos?utm_source=TIGON+Golf+Carts&utm_medium=Financing&utm_campaign=Business&utm_term=Best+Golf+Cart+Financing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-ev-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Quick Apply →
                  </a>
                </div>
              </div>

              {/* Dealer Direct Financing - Now in grid with others */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[5/3] overflow-hidden">
                  <img 
                    src="https://tigongolfcarts.com/wp-content/uploads/2024/11/trio-capital-leanding-And-TIGON-Golf-Carts.jpg" 
                    alt="Dealer Direct Financing" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Dealer Direct Financing</h3>
                  <p className="text-gray-600 mb-4 flex-1">Buy Now, Pay Later With Dealer Direct Financing*</p>
                  <a
                    href="https://dealerdirect.apptraker.com/my/guest?dealer=10735"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-ev-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Quick Apply →
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-gray-500 max-w-4xl mx-auto">
                * Terms and conditions apply. Financing subject to credit approval. APR, terms, and conditions may vary based on creditworthiness, 
                loan amount, and other factors. Contact your chosen financing partner for complete details and current rates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}