"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { 
  Brain, Code, BookOpen, Timer, Trophy, RotateCcw, CheckCircle2, XCircle, 
  User, GraduationCap, Globe, Cpu, Sun, Moon, HelpCircle, SkipForward, 
  Medal, Info, Hash, Building, Calendar, BarChart3, TrendingUp, Target, Clock
} from "lucide-react"
import { useTheme } from "next-themes"

type Question = {
  question: string
  options: string[]
  correct: number
}

type Course = {
  name: string
  icon: React.ReactNode
  color: string
  questions: Question[]
}

type StudentInfo = {
  name: string
  rollNo: string
  branch: string
  semester: string
  college: string
}

type LeaderboardEntry = {
  name: string
  rollNo: string
  college: string
  course: string
  score: number
  total: number
  percentage: number
  date: string
}

type Statistics = {
  totalAttempts: number
  totalQuestions: number
  totalCorrect: number
  averageScore: number
  bestScore: number
  lastPlayed: string
  categoryStats: Record<string, { attempts: number; bestScore: number; totalCorrect: number }>
}

const courses: Record<string, Course> = {
  GK: {
    name: "General Knowledge",
    icon: <Globe className="h-6 w-6" />,
    color: "from-blue-500 to-cyan-500",
    questions: [
      { question: "Bharat ki rajdhani kya hai?", options: ["Delhi", "Mumbai", "Kolkata", "Chennai"], correct: 0 },
      { question: "Bharat ka rashtriya pashu kaun sa hai?", options: ["Sher", "Bagh", "Haathi", "Mor"], correct: 1 },
      { question: "Bharat ka rashtriya geet kisne likha?", options: ["Mahatma Gandhi", "Rabindranath Tagore", "Jawaharlal Nehru", "Bankim Chandra"], correct: 1 },
      { question: "Hamare solar system ka sabse bada grah kaun sa hai?", options: ["Earth", "Mars", "Jupiter", "Saturn"], correct: 2 },
      { question: "Sabse bada mahasagar kaun sa hai?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
      { question: "Telephone ka avishkar kisne kiya?", options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Albert Einstein"], correct: 1 },
      { question: "Japan ki currency kya hai?", options: ["Yuan", "Won", "Yen", "Ringgit"], correct: 2 },
      { question: "Kaun sa grah Red Planet ke naam se jaana jata hai?", options: ["Venus", "Mars", "Mercury", "Jupiter"], correct: 1 },
      { question: "Mona Lisa painting kisne banayi?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"], correct: 2 },
      { question: "Sabse bada mahadweep kaun sa hai?", options: ["Africa", "North America", "Europe", "Asia"], correct: 3 },
    ],
  },
  C: {
    name: "C Programming",
    icon: <Code className="h-6 w-6" />,
    color: "from-green-500 to-emerald-500",
    questions: [
      { question: "C language mein main() function ka return type kya hota hai?", options: ["void", "int", "float", "char"], correct: 1 },
      { question: "Printf() function kis header file mein defined hai?", options: ["conio.h", "stdio.h", "stdlib.h", "string.h"], correct: 1 },
      { question: "C mein single line comment ke liye kya use hota hai?", options: ["/* */", "//", "#", "--"], correct: 1 },
      { question: "C language mein integer ka size kitna hota hai (32-bit system)?", options: ["2 bytes", "4 bytes", "8 bytes", "1 byte"], correct: 1 },
      { question: "Pointer variable kya store karta hai?", options: ["Value", "Address", "Character", "Float"], correct: 1 },
      { question: "scanf() function mein & ka kya use hai?", options: ["Multiplication", "Address of variable", "Bitwise AND", "Logical AND"], correct: 1 },
      { question: "C mein array ka index kahan se start hota hai?", options: ["0", "1", "-1", "2"], correct: 0 },
      { question: "malloc() function kya karta hai?", options: ["Memory free", "Memory allocate", "Memory copy", "Memory move"], correct: 1 },
      { question: "C mein string ka end kis character se hota hai?", options: ["\\0", "\\n", "\\t", "\\r"], correct: 0 },
      { question: "sizeof() operator kya return karta hai?", options: ["Address", "Value", "Size in bytes", "Data type"], correct: 2 },
    ],
  },
  DSA: {
    name: "Data Structures",
    icon: <Cpu className="h-6 w-6" />,
    color: "from-purple-500 to-pink-500",
    questions: [
      { question: "Binary search ki time complexity kya hai?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1 },
      { question: "LIFO principle kaun si data structure use karti hai?", options: ["Queue", "Stack", "Array", "Linked List"], correct: 1 },
      { question: "FIFO principle kaun si data structure use karti hai?", options: ["Stack", "Queue", "Tree", "Graph"], correct: 1 },
      { question: "Quick Sort ka worst case kya hai?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 2 },
      { question: "Tree mein pehle root visit karne wala traversal kaun sa hai?", options: ["Inorder", "Preorder", "Postorder", "Level Order"], correct: 1 },
      { question: "Complete binary tree kya hoti hai?", options: ["Sab levels filled", "Sab leaves same level", "Do children hain", "Balanced tree"], correct: 0 },
      { question: "Kaun si sorting stable hai?", options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"], correct: 2 },
      { question: "Hash table mein average search time kya hai?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: 2 },
      { question: "Leaf node kya hoti hai?", options: ["Root node", "Bina children wali node", "Ek child wali node", "Parent node"], correct: 1 },
      { question: "BFS kaun si data structure use karta hai?", options: ["Stack", "Queue", "Array", "Heap"], correct: 1 },
    ],
  },
  DBMS: {
    name: "Database Management",
    icon: <BookOpen className="h-6 w-6" />,
    color: "from-orange-500 to-yellow-500",
    questions: [
      { question: "SQL ka full form kya hai?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"], correct: 0 },
      { question: "Inme se SQL command type nahi hai?", options: ["DDL", "DML", "DCL", "DPL"], correct: 3 },
      { question: "Primary key kya hoti hai?", options: ["Duplicate values allowed", "Unique identifier", "Foreign reference", "Null allowed"], correct: 1 },
      { question: "Kaun sa JOIN dono tables ke sab rows return karta hai?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], correct: 3 },
      { question: "Normalization kya hai?", options: ["Redundancy add karna", "Redundancy hatana", "Tables add karna", "Tables hatana"], correct: 1 },
      { question: "ACID ka matlab kya hai?", options: ["Atomicity, Consistency, Isolation, Durability", "Atomic, Constant, Isolated, Durable", "Add, Create, Insert, Delete", "Inme se koi nahi"], correct: 0 },
      { question: "NoSQL database kaun si hai?", options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"], correct: 2 },
      { question: "DELETE command kya karti hai?", options: ["Table remove", "Rows remove", "Database remove", "Column remove"], correct: 1 },
      { question: "Foreign key kisko reference karti hai?", options: ["Same table", "Dusri table ki primary key", "Koi bhi column", "Index"], correct: 1 },
      { question: "GROUP BY kis ke saath use hota hai?", options: ["WHERE", "HAVING", "ORDER BY", "Aggregate functions"], correct: 3 },
    ],
  },
}

const branches = [
  "Computer Science (CS)",
  "Information Technology (IT)",
  "Electronics & Communication (EC)",
  "Electrical Engineering (EE)",
  "Mechanical Engineering (ME)",
  "Civil Engineering (CE)",
  "BCA",
  "MCA",
  "Other"
]

const semesters = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"]

type GameState = "welcome" | "instructions" | "menu" | "playing" | "result" | "leaderboard" | "statistics"

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-4 right-4 p-3 rounded-full bg-secondary hover:bg-secondary/80 border border-border transition-colors z-50"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 text-yellow-400" />
      ) : (
        <Moon className="h-5 w-5 text-primary" />
      )}
    </button>
  )
}

export function Quiz() {
  const [gameState, setGameState] = useState<GameState>("welcome")
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({
    name: "",
    rollNo: "",
    branch: "",
    semester: "",
    college: ""
  })
  const [currentCourse, setCurrentCourse] = useState<string | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [timer, setTimer] = useState(15)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  
  // Lifelines
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState(false)
  const [skipUsed, setSkipUsed] = useState(false)
  const [hiddenOptions, setHiddenOptions] = useState<number[]>([])
  
  // Leaderboard
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  
  // Statistics
  const [statistics, setStatistics] = useState<Statistics>({
    totalAttempts: 0,
    totalQuestions: 0,
    totalCorrect: 0,
    averageScore: 0,
    bestScore: 0,
    lastPlayed: "",
    categoryStats: {}
  })

  const currentQuestions = currentCourse ? courses[currentCourse].questions : []
  const currentQuestion = currentQuestions[questionIndex]

  // Load leaderboard and statistics from localStorage
  useEffect(() => {
    const savedLeaderboard = localStorage.getItem("brainHubLeaderboard")
    if (savedLeaderboard) {
      setLeaderboard(JSON.parse(savedLeaderboard))
    }
    
    const savedStats = localStorage.getItem("brainHubStatistics")
    if (savedStats) {
      setStatistics(JSON.parse(savedStats))
    }
  }, [])

  // Update statistics
  const updateStatistics = useCallback((courseName: string, finalScore: number, total: number) => {
    setStatistics(prev => {
      const newTotalAttempts = prev.totalAttempts + 1
      const newTotalQuestions = prev.totalQuestions + total
      const newTotalCorrect = prev.totalCorrect + finalScore
      const newAverageScore = Math.round((newTotalCorrect / newTotalQuestions) * 100)
      const currentPercentage = Math.round((finalScore / total) * 100)
      const newBestScore = Math.max(prev.bestScore, currentPercentage)
      
      const categoryStats = { ...prev.categoryStats }
      if (!categoryStats[courseName]) {
        categoryStats[courseName] = { attempts: 0, bestScore: 0, totalCorrect: 0 }
      }
      categoryStats[courseName].attempts += 1
      categoryStats[courseName].totalCorrect += finalScore
      categoryStats[courseName].bestScore = Math.max(categoryStats[courseName].bestScore, currentPercentage)
      
      const newStats: Statistics = {
        totalAttempts: newTotalAttempts,
        totalQuestions: newTotalQuestions,
        totalCorrect: newTotalCorrect,
        averageScore: newAverageScore,
        bestScore: newBestScore,
        lastPlayed: new Date().toLocaleString(),
        categoryStats
      }
      
      localStorage.setItem("brainHubStatistics", JSON.stringify(newStats))
      return newStats
    })
  }, [])

  // Save to leaderboard
  const saveToLeaderboard = useCallback((courseName: string, finalScore: number, total: number) => {
    const entry: LeaderboardEntry = {
      name: studentInfo.name,
      rollNo: studentInfo.rollNo,
      college: studentInfo.college,
      course: courseName,
      score: finalScore,
      total: total,
      percentage: Math.round((finalScore / total) * 100),
      date: new Date().toLocaleDateString()
    }
    
    const newLeaderboard = [...leaderboard, entry]
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 10)
    
    setLeaderboard(newLeaderboard)
    localStorage.setItem("brainHubLeaderboard", JSON.stringify(newLeaderboard))
  }, [studentInfo, leaderboard])

  const handleAnswer = useCallback((choice: number) => {
    if (showFeedback) return

    setSelectedAnswer(choice)
    setShowFeedback(true)
    setAnswers((prev) => [...prev, choice])

    const isCorrect = choice === currentQuestion?.correct
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }

    setTimeout(() => {
      if (questionIndex + 1 >= currentQuestions.length) {
        const finalScore = isCorrect ? score + 1 : score
        if (currentCourse) {
          saveToLeaderboard(courses[currentCourse].name, finalScore, currentQuestions.length)
          updateStatistics(courses[currentCourse].name, finalScore, currentQuestions.length)
        }
        setGameState("result")
      } else {
        setQuestionIndex((prev) => prev + 1)
        setTimer(15)
        setSelectedAnswer(null)
        setShowFeedback(false)
        setHiddenOptions([])
      }
    }, 1200)
  }, [showFeedback, currentQuestion, questionIndex, currentQuestions.length, score, currentCourse, saveToLeaderboard, updateStatistics])

  // 50-50 Lifeline
  const useFiftyFifty = () => {
    if (fiftyFiftyUsed || showFeedback || !currentQuestion) return
    
    setFiftyFiftyUsed(true)
    const correctIndex = currentQuestion.correct
    const wrongIndices = [0, 1, 2, 3].filter(i => i !== correctIndex)
    
    // Randomly select 2 wrong options to hide
    const shuffled = wrongIndices.sort(() => Math.random() - 0.5)
    setHiddenOptions([shuffled[0], shuffled[1]])
  }

  // Skip Lifeline
  const useSkip = () => {
    if (skipUsed || showFeedback) return
    
    setSkipUsed(true)
    setAnswers((prev) => [...prev, null])
    
    if (questionIndex + 1 >= currentQuestions.length) {
      if (currentCourse) {
        saveToLeaderboard(courses[currentCourse].name, score, currentQuestions.length)
        updateStatistics(courses[currentCourse].name, score, currentQuestions.length)
      }
      setGameState("result")
    } else {
      setQuestionIndex((prev) => prev + 1)
      setTimer(15)
      setHiddenOptions([])
    }
  }

  useEffect(() => {
    if (gameState !== "playing" || showFeedback) return

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          handleAnswer(-1)
          return 15
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [gameState, showFeedback, handleAnswer])

  const startQuiz = (course: string) => {
    setCurrentCourse(course)
    setQuestionIndex(0)
    setScore(0)
    setTimer(15)
    setSelectedAnswer(null)
    setShowFeedback(false)
    setAnswers([])
    setFiftyFiftyUsed(false)
    setSkipUsed(false)
    setHiddenOptions([])
    setGameState("playing")
  }

  const restartQuiz = () => {
    setGameState("menu")
    setCurrentCourse(null)
    setQuestionIndex(0)
    setScore(0)
    setTimer(15)
    setSelectedAnswer(null)
    setShowFeedback(false)
    setAnswers([])
    setFiftyFiftyUsed(false)
    setSkipUsed(false)
    setHiddenOptions([])
  }

  const isFormValid = studentInfo.name.trim() && studentInfo.rollNo.trim() && 
                       studentInfo.branch && studentInfo.semester && studentInfo.college.trim()

  const getOptionStyle = (index: number) => {
    if (hiddenOptions.includes(index)) {
      return "opacity-30 cursor-not-allowed bg-secondary/30 text-muted-foreground border-border"
    }
    if (!showFeedback) {
      return "bg-secondary hover:bg-secondary/80 text-secondary-foreground border-border hover:border-primary/50"
    }
    if (index === currentQuestion?.correct) {
      return "bg-accent text-accent-foreground border-accent"
    }
    if (index === selectedAnswer && selectedAnswer !== currentQuestion?.correct) {
      return "bg-destructive text-destructive-foreground border-destructive"
    }
    return "bg-secondary/50 text-muted-foreground border-border"
  }

  const getScoreEmoji = (percentage: number) => {
    if (percentage >= 90) return "text-yellow-400"
    if (percentage >= 70) return "text-green-400"
    if (percentage >= 50) return "text-blue-400"
    return "text-orange-400"
  }

  const getRankBadge = (index: number) => {
    if (index === 0) return "bg-yellow-500/20 text-yellow-500 border-yellow-500/50"
    if (index === 1) return "bg-gray-400/20 text-gray-400 border-gray-400/50"
    if (index === 2) return "bg-orange-600/20 text-orange-600 border-orange-600/50"
    return "bg-secondary text-muted-foreground border-border"
  }

  // Welcome Screen with Student Form
  if (gameState === "welcome") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <ThemeToggle />
        <Card className="w-full max-w-md border-border bg-card">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
              <GraduationCap className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl font-bold text-foreground">Brain Hub Quiz</CardTitle>
            <p className="text-muted-foreground mt-2">College Level Quiz Application</p>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <User className="h-4 w-4" /> Student Name
              </label>
              <Input
                type="text"
                placeholder="Enter your full name"
                value={studentInfo.name}
                onChange={(e) => setStudentInfo({...studentInfo, name: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Hash className="h-4 w-4" /> Roll Number
              </label>
              <Input
                type="text"
                placeholder="Enter your roll number"
                value={studentInfo.rollNo}
                onChange={(e) => setStudentInfo({...studentInfo, rollNo: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4" /> Branch
              </label>
              <select
                value={studentInfo.branch}
                onChange={(e) => setStudentInfo({...studentInfo, branch: e.target.value})}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
              >
                <option value="">Select Branch</option>
                {branches.map((branch) => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Semester
              </label>
              <select
                value={studentInfo.semester}
                onChange={(e) => setStudentInfo({...studentInfo, semester: e.target.value})}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
              >
                <option value="">Select Semester</option>
                {semesters.map((sem) => (
                  <option key={sem} value={sem}>{sem} Semester</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Building className="h-4 w-4" /> College Name
              </label>
              <Input
                type="text"
                placeholder="Enter your college name"
                value={studentInfo.college}
                onChange={(e) => setStudentInfo({...studentInfo, college: e.target.value})}
              />
            </div>

            <Button
              onClick={() => setGameState("instructions")}
              disabled={!isFormValid}
              className="w-full h-12 text-lg bg-primary text-primary-foreground hover:bg-primary/90 mt-4"
            >
              Continue
            </Button>
            
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => setGameState("leaderboard")}
                className="flex-1 text-muted-foreground hover:text-foreground text-sm"
              >
                <Medal className="h-4 w-4 mr-1" /> Leaderboard
              </Button>
              <Button
                variant="ghost"
                onClick={() => setGameState("statistics")}
                className="flex-1 text-muted-foreground hover:text-foreground text-sm"
              >
                <BarChart3 className="h-4 w-4 mr-1" /> Statistics
              </Button>
            </div>
            
            <div className="text-center text-xs text-muted-foreground pt-2 border-t border-border">
              <p>Developed for College Project - Python Programming</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Instructions Screen
  if (gameState === "instructions") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <ThemeToggle />
        <Card className="w-full max-w-lg border-border bg-card">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Info className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">How to Play</CardTitle>
            <p className="text-muted-foreground mt-1">Please read the instructions carefully</p>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="space-y-3 text-sm">
              <div className="flex gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold shrink-0">1</div>
                <div>
                  <p className="font-medium text-foreground">Choose a Subject</p>
                  <p className="text-muted-foreground">Select from GK, Python, DSA, or DBMS categories</p>
                </div>
              </div>
              
              <div className="flex gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold shrink-0">2</div>
                <div>
                  <p className="font-medium text-foreground">Answer Questions</p>
                  <p className="text-muted-foreground">Each quiz has 10 multiple choice questions</p>
                </div>
              </div>
              
              <div className="flex gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold shrink-0">3</div>
                <div>
                  <p className="font-medium text-foreground">Time Limit</p>
                  <p className="text-muted-foreground">You have 15 seconds to answer each question</p>
                </div>
              </div>
              
              <div className="flex gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold shrink-0">4</div>
                <div>
                  <p className="font-medium text-foreground">Use Lifelines</p>
                  <p className="text-muted-foreground">You get one 50-50 and one Skip lifeline per quiz</p>
                </div>
              </div>
            </div>
            
            <div className="rounded-lg bg-accent/10 p-4 border border-accent/20">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-accent" /> Lifelines Available
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <HelpCircle className="h-4 w-4 text-yellow-500" />
                  <span><strong>50-50:</strong> Removes 2 wrong options</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <SkipForward className="h-4 w-4 text-blue-500" />
                  <span><strong>Skip:</strong> Skip current question</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 pt-2">
              <Button
                variant="secondary"
                onClick={() => setGameState("welcome")}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={() => setGameState("menu")}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Start Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Leaderboard Screen
  if (gameState === "leaderboard") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <ThemeToggle />
        <Card className="w-full max-w-lg border-border bg-card">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/10">
              <Medal className="h-8 w-8 text-yellow-500" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Leaderboard</CardTitle>
            <p className="text-muted-foreground mt-1">Top 10 Quiz Champions</p>
          </CardHeader>
          <CardContent className="pt-4">
            {leaderboard.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Trophy className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No scores yet. Be the first to play!</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {leaderboard.map((entry, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary/80 transition-colors"
                  >
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border ${getRankBadge(index)} font-bold text-sm`}>
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{entry.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{entry.college} | {entry.course}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${getScoreEmoji(entry.percentage)}`}>{entry.percentage}%</p>
                      <p className="text-xs text-muted-foreground">{entry.score}/{entry.total}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <Button
              onClick={() => setGameState("welcome")}
              className="w-full mt-6"
              variant="secondary"
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Statistics Screen
  if (gameState === "statistics") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <ThemeToggle />
        <Card className="w-full max-w-lg border-border bg-card">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Your Statistics</CardTitle>
            <p className="text-muted-foreground mt-1">Track your quiz performance</p>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {statistics.totalAttempts === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Target className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No statistics yet. Play a quiz to see your stats!</p>
              </div>
            ) : (
              <>
                {/* Overall Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-secondary/50 p-4 text-center">
                    <Target className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold text-foreground">{statistics.totalAttempts}</p>
                    <p className="text-xs text-muted-foreground">Total Attempts</p>
                  </div>
                  <div className="rounded-xl bg-secondary/50 p-4 text-center">
                    <TrendingUp className="h-6 w-6 mx-auto mb-2 text-accent" />
                    <p className="text-2xl font-bold text-foreground">{statistics.averageScore}%</p>
                    <p className="text-xs text-muted-foreground">Average Score</p>
                  </div>
                  <div className="rounded-xl bg-secondary/50 p-4 text-center">
                    <Trophy className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
                    <p className="text-2xl font-bold text-foreground">{statistics.bestScore}%</p>
                    <p className="text-xs text-muted-foreground">Best Score</p>
                  </div>
                  <div className="rounded-xl bg-secondary/50 p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-green-500" />
                    <p className="text-2xl font-bold text-foreground">{statistics.totalCorrect}/{statistics.totalQuestions}</p>
                    <p className="text-xs text-muted-foreground">Correct Answers</p>
                  </div>
                </div>

                {/* Category-wise Stats */}
                {Object.keys(statistics.categoryStats).length > 0 && (
                  <div className="rounded-xl bg-secondary/30 p-4">
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Category Performance
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(statistics.categoryStats).map(([category, stats]) => (
                        <div key={category} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                          <div>
                            <p className="font-medium text-foreground text-sm">{category}</p>
                            <p className="text-xs text-muted-foreground">{stats.attempts} attempts</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-primary">{stats.bestScore}%</p>
                            <p className="text-xs text-muted-foreground">Best Score</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Last Played */}
                {statistics.lastPlayed && (
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Last played: {statistics.lastPlayed}</span>
                  </div>
                )}
              </>
            )}
            
            <Button
              onClick={() => setGameState("menu")}
              className="w-full mt-4"
              variant="secondary"
            >
              Back to Menu
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Category Selection Menu
  if (gameState === "menu") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <ThemeToggle />
        <Card className="w-full max-w-lg border-border bg-card">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              Welcome, <span className="text-primary">{studentInfo.name}</span>!
            </CardTitle>
            <p className="text-muted-foreground mt-1 text-sm">
              {studentInfo.branch} | {studentInfo.semester} Semester
            </p>
            <p className="text-muted-foreground text-xs">{studentInfo.college}</p>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground mb-4">Choose a subject to begin</p>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(courses).map(([key, course]) => (
                <button
                  key={key}
                  onClick={() => startQuiz(key)}
                  className="group relative overflow-hidden rounded-xl border-2 border-border bg-secondary p-5 text-left transition-all hover:border-primary hover:bg-secondary/80"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  <div className="relative">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-background/50">
                      {course.icon}
                    </div>
                    <h3 className="font-semibold text-foreground">{course.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{course.questions.length} Questions</p>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2">
              <Button
                variant="ghost"
                onClick={() => setGameState("instructions")}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                <Info className="h-4 w-4 mr-1" /> How to Play
              </Button>
              <Button
                variant="ghost"
                onClick={() => setGameState("leaderboard")}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                <Medal className="h-4 w-4 mr-1" /> Leaderboard
              </Button>
              <Button
                variant="ghost"
                onClick={() => setGameState("statistics")}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                <BarChart3 className="h-4 w-4 mr-1" /> Statistics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Result Screen
  if (gameState === "result") {
    const percentage = Math.round((score / currentQuestions.length) * 100)
    const courseName = currentCourse ? courses[currentCourse].name : ""
    const passed = percentage >= 50

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <ThemeToggle />
        <Card className="w-full max-w-lg border-border bg-card">
          <CardHeader className="text-center pb-2">
            <div className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full ${passed ? "bg-accent/20" : "bg-destructive/20"}`}>
              <Trophy className={`h-10 w-10 ${getScoreEmoji(percentage)}`} />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Quiz Complete!</CardTitle>
            <p className="text-muted-foreground mt-1">{courseName}</p>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="rounded-xl bg-secondary/50 p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">Your Score</p>
              <div className={`text-6xl font-bold mb-2 ${getScoreEmoji(percentage)}`}>{percentage}%</div>
              <p className="text-foreground">
                <span className="font-semibold">{score}</span> correct out of{" "}
                <span className="font-semibold">{currentQuestions.length}</span> questions
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {percentage >= 90 ? "Outstanding! You're a genius!" :
                 percentage >= 70 ? "Great job! Keep it up!" :
                 percentage >= 50 ? "Good effort! Room for improvement." :
                 "Keep practicing! You'll get better!"}
              </p>
            </div>

            <div className="rounded-xl bg-secondary/30 p-4">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Answer Summary
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {currentQuestions.map((q, i) => (
                  <div key={i} className="flex items-start gap-3 p-2 rounded-lg bg-background/50">
                    {answers[i] === q.correct ? (
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    ) : answers[i] === null ? (
                      <SkipForward className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground line-clamp-2">{q.question}</p>
                      {answers[i] !== q.correct && (
                        <p className="text-xs text-accent mt-1">Correct: {q.options[q.correct]}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={restartQuiz} variant="secondary" className="flex-1 gap-2">
                <RotateCcw className="h-4 w-4" />
                New Subject
              </Button>
              <Button 
                onClick={() => currentCourse && startQuiz(currentCourse)} 
                className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Retry Quiz
              </Button>
            </div>
            
            <Button
              variant="ghost"
              onClick={() => setGameState("leaderboard")}
              className="w-full text-muted-foreground hover:text-foreground"
            >
              <Medal className="h-4 w-4 mr-2" /> View Leaderboard
            </Button>

            <div className="text-center text-xs text-muted-foreground pt-4 border-t border-border">
              <p>Student: <span className="font-medium">{studentInfo.name}</span> ({studentInfo.rollNo})</p>
              <p className="mt-1">{studentInfo.college}</p>
              <p className="mt-1">Brain Hub Quiz - College Project</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Quiz Playing Screen
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <ThemeToggle />
      <Card className="w-full max-w-lg border-border bg-card">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {currentCourse && courses[currentCourse].icon}
              <span className="text-sm text-muted-foreground">{currentCourse && courses[currentCourse].name}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary">
              <span className="text-sm font-medium text-foreground">
                Q {questionIndex + 1}/{currentQuestions.length}
              </span>
            </div>
          </div>
          <Progress value={((questionIndex + 1) / currentQuestions.length) * 100} className="h-2" />
          
          {/* Lifelines */}
          <div className="flex justify-center gap-3 mt-4">
            <button
              onClick={useFiftyFifty}
              disabled={fiftyFiftyUsed || showFeedback}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                fiftyFiftyUsed 
                  ? "opacity-40 cursor-not-allowed bg-secondary/30 border-border" 
                  : "bg-yellow-500/10 border-yellow-500/30 hover:bg-yellow-500/20 text-yellow-500"
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span className="text-sm font-medium">50-50</span>
            </button>
            <button
              onClick={useSkip}
              disabled={skipUsed || showFeedback}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                skipUsed 
                  ? "opacity-40 cursor-not-allowed bg-secondary/30 border-border" 
                  : "bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20 text-blue-500"
              }`}
            >
              <SkipForward className="h-4 w-4" />
              <span className="text-sm font-medium">Skip</span>
            </button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${timer <= 5 ? "bg-destructive/20" : "bg-primary/20"}`}>
              <Timer className={`h-5 w-5 ${timer <= 5 ? "text-destructive animate-pulse" : "text-primary"}`} />
              <span className={`text-2xl font-mono font-bold ${timer <= 5 ? "text-destructive" : "text-foreground"}`}>
                {timer}s
              </span>
            </div>
          </div>

          <div className="text-center py-4 px-2">
            <h2 className="text-xl font-semibold text-foreground leading-relaxed">{currentQuestion?.question}</h2>
          </div>

          <div className="space-y-3">
            {currentQuestion?.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !hiddenOptions.includes(index) && handleAnswer(index)}
                disabled={showFeedback || hiddenOptions.includes(index)}
                className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all ${getOptionStyle(index)} ${
                  !showFeedback && !hiddenOptions.includes(index) && "hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-background/50 text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center text-xs text-muted-foreground pt-2">
            <p>Player: <span className="font-medium">{studentInfo.name}</span> | Roll No: {studentInfo.rollNo}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
