import Layout from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { 
  Calendar, 
  DollarSign, 
  FileSpreadsheet, 
  Settings, 
  CheckCircle,
  AlertTriangle
} from "lucide-react";

const FormattingNumbersDates = () => {
  const tips = [
    {
      icon: <DollarSign className="h-5 w-5" />,
      title: "Currency Formatting",
      description: "Use consistent decimal places and currency symbols",
      example: "Always format as $15.00, not $15 or 15.00"
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      title: "Date Consistency",
      description: "Stick to one date format throughout your automation",
      example: "Use YYYY-MM-DD format for better sorting and filtering"
    },
    {
      icon: <FileSpreadsheet className="h-5 w-5" />,
      title: "Data Types",
      description: "Ensure Google Sheets recognizes your data types correctly",
      example: "Numbers as numbers, dates as dates, not text strings"
    }
  ];

  const commonIssues = [
    "Mixed date formats causing sorting problems",
    "Text values in numeric columns breaking calculations", 
    "Inconsistent currency symbols across entries",
    "Time zones causing date mismatches",
    "Leading zeros being stripped from numbers"
  ];

  return (
    <>
      <Helmet>
        <title>Formatting Numbers & Dates for Automated Google Sheets | Journal</title>
        <meta name="description" content="Tips for keeping Google Sheets data tidy in automations. Learn best practices for currency, date, and number formatting." />
      </Helmet>

      <Layout>
        <main className="container mx-auto px-6 py-16 max-w-4xl">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="outline" className="bg-gradient-to-r from-cyan-50 to-violet-50 dark:from-cyan-950 dark:to-violet-950">
                <FileSpreadsheet className="mr-2 h-3 w-3" />
                Automation Tips
              </Badge>
              <Badge variant="secondary">Jan 10, 2025</Badge>
            </div>
            
            <h1 className="text-4xl font-heading font-bold tracking-tight mb-4">
              Formatting Numbers & Dates for Automated Google Sheets
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              When building automation workflows that feed data into Google Sheets, consistent formatting 
              is crucial for maintaining clean, analyzable data. Here are the key strategies I've learned 
              from building finance logging bots and other automated data collection systems.
            </p>
          </motion.header>

          {/* Key Principles */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Key Formatting Principles</h2>
            
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
              {tips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-primary">
                          {tip.icon}
                        </div>
                        <CardTitle className="text-lg">{tip.title}</CardTitle>
                      </div>
                      <CardDescription className="leading-relaxed">
                        {tip.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-lg bg-muted/50 p-3 text-sm font-mono">
                        {tip.example}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Best Practices */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Implementation Best Practices</h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  n8n Configuration Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Currency Formatting
                  </h3>
                  <div className="bg-muted/50 rounded-lg p-4 text-sm font-mono space-y-2">
                    <p className="text-muted-foreground">// n8n JavaScript expression</p>
                    <p>{`{{ parseFloat($json.amount).toFixed(2) }}`}</p>
                    <p className="text-muted-foreground">// Result: "15.00" instead of "15"</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Date Standardization
                  </h3>
                  <div className="bg-muted/50 rounded-lg p-4 text-sm font-mono space-y-2">
                    <p className="text-muted-foreground">// n8n JavaScript expression</p>
                    <p>{`{{ new Date().toISOString().split('T')[0] }}`}</p>
                    <p className="text-muted-foreground">// Result: "2025-01-10" (YYYY-MM-DD)</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Time Zone Handling
                  </h3>
                  <div className="bg-muted/50 rounded-lg p-4 text-sm font-mono space-y-2">
                    <p className="text-muted-foreground">// Convert to specific timezone</p>
                    <p>{`{{ new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }) }}`}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Common Issues */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Common Issues to Avoid</h2>
            
            <Card className="border-amber-200 dark:border-amber-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="h-5 w-5" />
                  Watch Out For These Problems
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {commonIssues.map((issue, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-amber-500 mt-1">•</span>
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.section>

          {/* Google Sheets Integration */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold mb-6">Google Sheets Integration</h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Column Setup</CardTitle>
                  <CardDescription>
                    Configure your sheet columns for automatic data type recognition
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="font-medium">Amount Column</p>
                    <div className="bg-muted/50 rounded p-2 text-sm">
                      Format → Number → Currency
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium">Date Column</p>
                    <div className="bg-muted/50 rounded p-2 text-sm">
                      Format → Number → Date
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium">Category Column</p>
                    <div className="bg-muted/50 rounded p-2 text-sm">
                      Format → Number → Plain text
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Data Validation</CardTitle>
                  <CardDescription>
                    Add validation rules to maintain data quality
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="font-medium">Amount Validation</p>
                    <div className="bg-muted/50 rounded p-2 text-sm">
                      Greater than 0, Number format
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium">Date Range</p>
                    <div className="bg-muted/50 rounded p-2 text-sm">
                      Between valid date range
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium">Category List</p>
                    <div className="bg-muted/50 rounded p-2 text-sm">
                      List from range (predefined categories)
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Conclusion */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-cyan-50/50 to-violet-50/50 dark:from-cyan-950/20 dark:to-violet-950/20">
              <CardHeader>
                <CardTitle>Key Takeaways</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed">
                  Consistent data formatting in automation workflows saves hours of manual cleanup later. 
                  By setting up proper formatting rules in n8n and configuring Google Sheets columns correctly, 
                  your automated data will be clean, sortable, and ready for analysis from day one.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  These techniques have helped me maintain clean finance logs across multiple automation projects. 
                  The initial setup time is worth the long-term data quality benefits.
                </p>
              </CardContent>
            </Card>
          </motion.section>
        </main>
      </Layout>
    </>
  );
};

export default FormattingNumbersDates;
