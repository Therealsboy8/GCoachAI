import React, { useState, useRef } from 'react';
import { Camera, TrendingUp, Dumbbell, Users, Award, Calendar, Plus, X, Play, Heart, MessageCircle, Send, CheckCircle, Trash2, User, LogOut } from 'lucide-react';

export default function GCoachApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '', weight: '' });
  const [onboardingData, setOnboardingData] = useState({ name: '', weight: '', caloriesGoal: 2200 });
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState({
    name: '',
    email: '',
    weight: 0,
    streak: 0,
    totalWorkouts: 0,
    caloriesGoal: 2200
  });

  const [workouts, setWorkouts] = useState([]);
  const [meals, setMeals] = useState([]);
  const [posts, setPosts] = useState([
    { id: 1, user: 'Sarah_Fitness', avatar: '💪', content: 'Just hit a new PR on deadlifts! 405lbs x 3 reps!', likes: 234, comments: 18, timestamp: '2h ago' },
    { id: 2, user: 'Mike_Gains', avatar: '🦍', content: 'Morning cardio session complete! 5 miles done ✅', likes: 156, comments: 12, timestamp: '4h ago' }
  ]);

  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [showAddMeal, setShowAddMeal] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showPhotoCapture, setShowPhotoCapture] = useState(false);
  const [showWorkoutSession, setShowWorkoutSession] = useState(false);

  const [activeWorkout, setActiveWorkout] = useState({ exercises: [], startTime: null });
  const [currentExercise, setCurrentExercise] = useState({ exercise: '', muscleGroup: 'Chest', sets: [] });
  const [currentSet, setCurrentSet] = useState({ weight: '', reps: '' });

  const [newWorkout, setNewWorkout] = useState({ exercise: '', weight: '', reps: '', sets: '', muscleGroup: 'Chest' });
  const [newMeal, setNewMeal] = useState({ name: '', calories: '', protein: '' });
  const [newPost, setNewPost] = useState('');
  const [aiAnalyzing, setAiAnalyzing] = useState(false);

  const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio'];
  
  const animalComparisons = [
    { animal: '🐜 Ant', strength: 'Can lift 50x body weight', userEquivalent: user.weight * 50 },
    { animal: '🦍 Gorilla', strength: 'Can lift 10x body weight', userEquivalent: user.weight * 10 },
    { animal: '🐻 Bear', strength: 'Can lift 5x body weight', userEquivalent: user.weight * 5 },
    { animal: '🦅 Eagle', strength: 'Can carry 4x body weight', userEquivalent: user.weight * 4 }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.email && loginForm.password) {
      // In real app, would validate credentials
      setUser({
        name: 'Returning User',
        email: loginForm.email,
        weight: 180,
        streak: 5,
        totalWorkouts: 47,
        caloriesGoal: 2200
      });
      setIsAuthenticated(true);
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (signupForm.email && signupForm.password) {
      setShowOnboarding(true);
    }
  };

  const handleSocialSignup = () => {
    setShowOnboarding(true);
  };

  const completeOnboarding = (e) => {
    e.preventDefault();
    if (onboardingData.name && onboardingData.weight) {
      setUser({
        name: onboardingData.name,
        email: signupForm.email || 'social@login.com',
        weight: parseInt(onboardingData.weight),
        streak: 0,
        totalWorkouts: 0,
        caloriesGoal: parseInt(onboardingData.caloriesGoal)
      });
      setWorkouts([]);
      setMeals([]);
      setIsAuthenticated(true);
      setShowOnboarding(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser({ name: '', email: '', weight: 0, streak: 0, totalWorkouts: 0, caloriesGoal: 2200 });
    setWorkouts([]);
    setMeals([]);
    setActiveTab('dashboard');
  };

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      alert('Camera access denied or not available');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL('image/png');
      setCapturedImage(imageData);
      stopCamera();
    }
  };

  const analyzePhoto = () => {
    setAiAnalyzing(true);
    setTimeout(() => {
      const estimatedCalories = Math.floor(Math.random() * 400) + 200;
      const estimatedProtein = Math.floor(estimatedCalories / 15);
      setNewMeal({
        name: 'AI Analyzed Meal',
        calories: estimatedCalories.toString(),
        protein: estimatedProtein.toString()
      });
      setAiAnalyzing(false);
      setCapturedImage(null);
      setShowPhotoCapture(false);
      setShowAddMeal(true);
    }, 2000);
  };

  const analyzeTextMeal = () => {
    if (!newMeal.name) return;
    
    setAiAnalyzing(true);
    setTimeout(() => {
      // Simple AI estimation based on common foods
      const mealLower = newMeal.name.toLowerCase();
      let estimatedCalories = 300;
      let estimatedProtein = 20;
      
      if (mealLower.includes('salad')) {
        estimatedCalories = 250;
        estimatedProtein = 15;
      } else if (mealLower.includes('burger') || mealLower.includes('pizza')) {
        estimatedCalories = 600;
        estimatedProtein = 30;
      } else if (mealLower.includes('chicken') || mealLower.includes('steak')) {
        estimatedCalories = 400;
        estimatedProtein = 45;
      } else if (mealLower.includes('pasta')) {
        estimatedCalories = 500;
        estimatedProtein = 18;
      } else if (mealLower.includes('rice')) {
        estimatedCalories = 350;
        estimatedProtein = 8;
      }
      
      setNewMeal({
        ...newMeal,
        calories: estimatedCalories.toString(),
        protein: estimatedProtein.toString()
      });
      setAiAnalyzing(false);
    }, 1500);
  };

  const calculateTotalCalories = () => meals.reduce((sum, meal) => sum + meal.calories, 0);

  const getStrengthLevel = (exercise, weight) => {
    const ratio = weight / user.weight;
    if (ratio >= 2) return 'Elite 🏆';
    if (ratio >= 1.5) return 'Advanced 💪';
    if (ratio >= 1) return 'Intermediate 📈';
    return 'Beginner 🌱';
  };

  const startWorkoutSession = () => {
    setShowWorkoutSession(true);
    setActiveWorkout({ exercises: [], startTime: new Date() });
  };

  const addSetToExercise = () => {
    if (currentSet.weight && currentSet.reps) {
      setCurrentExercise({
        ...currentExercise,
        sets: [...currentExercise.sets, { weight: parseInt(currentSet.weight), reps: parseInt(currentSet.reps) }]
      });
      setCurrentSet({ weight: '', reps: '' });
    }
  };

  const finishExercise = () => {
    if (currentExercise.exercise && currentExercise.sets.length > 0) {
      setActiveWorkout({ ...activeWorkout, exercises: [...activeWorkout.exercises, {...currentExercise}] });
      setCurrentExercise({ exercise: '', muscleGroup: 'Chest', sets: [] });
    }
  };

  const finishWorkout = () => {
    if (activeWorkout.exercises.length > 0) {
      const newWorkouts = activeWorkout.exercises.map((ex, idx) => ({
        id: Date.now() + idx,
        date: new Date().toISOString().split('T')[0],
        exercise: ex.exercise,
        muscleGroup: ex.muscleGroup,
        weight: Math.max(...ex.sets.map(s => s.weight)),
        reps: ex.sets[0].reps,
        sets: ex.sets.length
      }));
      setWorkouts([...newWorkouts, ...workouts]);
      setUser({...user, totalWorkouts: user.totalWorkouts + 1, streak: user.streak + 1});
      setActiveWorkout({ exercises: [], startTime: null });
      setShowWorkoutSession(false);
    }
  };

  const addWorkout = () => {
    if (newWorkout.exercise && newWorkout.weight && newWorkout.reps && newWorkout.sets) {
      setWorkouts([{
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        ...newWorkout,
        weight: parseInt(newWorkout.weight),
        reps: parseInt(newWorkout.reps),
        sets: parseInt(newWorkout.sets)
      }, ...workouts]);
      setNewWorkout({ exercise: '', weight: '', reps: '', sets: '', muscleGroup: 'Chest' });
      setShowAddWorkout(false);
      setUser({...user, totalWorkouts: user.totalWorkouts + 1, streak: user.streak + 1});
    }
  };

  const addMeal = () => {
    if (newMeal.name && newMeal.calories) {
      const now = new Date();
      setMeals([...meals, {
        id: Date.now(),
        ...newMeal,
        calories: parseInt(newMeal.calories),
        protein: parseInt(newMeal.protein || 0),
        time: now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      }]);
      setNewMeal({ name: '', calories: '', protein: '' });
      setShowAddMeal(false);
    }
  };

  const createPost = () => {
    if (newPost.trim()) {
      setPosts([{
        id: Date.now(),
        user: user.name,
        avatar: '🔥',
        content: newPost,
        likes: 0,
        comments: 0,
        timestamp: 'Just now'
      }, ...posts]);
      setNewPost('');
      setShowCreatePost(false);
    }
  };

  const likePost = (postId) => {
    setPosts(posts.map(post => post.id === postId ? {...post, likes: post.likes + 1} : post));
  };

  const deleteSet = (index) => {
    setCurrentExercise({ ...currentExercise, sets: currentExercise.sets.filter((_, i) => i !== index) });
  };

  // Onboarding Screen
  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Welcome to GCoachAI 🤖
            </h1>
            <p className="text-purple-300">Let's set up your profile</p>
          </div>

          <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 shadow-2xl">
            <form onSubmit={completeOnboarding} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2 text-purple-300">What's your name?</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={onboardingData.name}
                  onChange={(e) => setOnboardingData({...onboardingData, name: e.target.value})}
                  className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2 text-purple-300">Current Weight (lbs)</label>
                <input
                  type="number"
                  placeholder="Enter your weight"
                  value={onboardingData.weight}
                  onChange={(e) => setOnboardingData({...onboardingData, weight: e.target.value})}
                  className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-purple-300">Daily Calorie Goal</label>
                <input
                  type="number"
                  placeholder="2200"
                  value={onboardingData.caloriesGoal}
                  onChange={(e) => setOnboardingData({...onboardingData, caloriesGoal: e.target.value})}
                  className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold"
              >
                Get Started 🚀
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Login/Signup Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              GCoachAI 🤖
            </h1>
            <p className="text-purple-300">Your ultimate fitness companion</p>
          </div>

          <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 shadow-2xl">
            <div className="flex gap-2 mb-6">
              <button onClick={() => setShowLogin(true)} className={`flex-1 py-3 rounded-lg font-bold transition-all ${showLogin ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-purple-900/30 text-purple-300'}`}>
                Login
              </button>
              <button onClick={() => setShowLogin(false)} className={`flex-1 py-3 rounded-lg font-bold transition-all ${!showLogin ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-purple-900/30 text-purple-300'}`}>
                Sign Up
              </button>
            </div>

            {showLogin ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <input type="email" placeholder="Email" value={loginForm.email} onChange={(e) => setLoginForm({...loginForm, email: e.target.value})} className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400" required />
                <input type="password" placeholder="Password" value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})} className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400" required />
                <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold">Login</button>
                
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-purple-500/30"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-transparent text-purple-300">Or continue with</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button type="button" onClick={handleSocialSignup} className="w-full bg-white hover:bg-gray-100 text-gray-900 py-3 rounded-lg font-bold flex items-center justify-center gap-3 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </button>

                  <button type="button" onClick={handleSocialSignup} className="w-full bg-black hover:bg-gray-900 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-3 transition-colors border border-purple-500/30">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                    Continue with GitHub
                  </button>

                  <button type="button" onClick={handleSocialSignup} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-3 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Continue with Facebook
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="bg-black/30 backdrop-blur-lg border-b border-purple-500/20 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">GCoachAI 🤖</h1>
          <div className="text-right">
            <div className="text-sm text-purple-300">Streak</div>
            <div className="text-2xl font-bold text-orange-400">{user.streak} 🔥</div>
          </div>
        </div>
      </div>

      <div className="bg-black/20 backdrop-blur-lg border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto flex gap-1 p-2">
          {[
            { id: 'dashboard', icon: TrendingUp, label: 'Dashboard' },
            { id: 'workouts', icon: Dumbbell, label: 'Workouts' },
            { id: 'nutrition', icon: Camera, label: 'Nutrition' },
            { id: 'social', icon: Users, label: 'Social' },
            { id: 'compare', icon: Award, label: 'Compare' },
            { id: 'account', icon: User, label: 'Account' }
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 flex flex-col items-center gap-1 p-3 rounded-lg transition-all ${activeTab === tab.id ? 'bg-purple-600 text-white' : 'text-purple-300 hover:bg-purple-500/20'}`}>
              <tab.icon size={20} />
              <span className="text-xs">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 shadow-xl">
                <div className="text-purple-200 text-sm mb-2">Current Weight</div>
                <div className="text-4xl font-bold mb-1">{user.weight} lbs</div>
                <div className="text-purple-300 text-sm">Track your progress</div>
              </div>
              <div className="bg-gradient-to-br from-pink-600 to-pink-800 rounded-2xl p-6 shadow-xl">
                <div className="text-pink-200 text-sm mb-2">Total Workouts</div>
                <div className="text-4xl font-bold mb-1">{user.totalWorkouts}</div>
                <div className="text-pink-300 text-sm">Keep it up!</div>
              </div>
              <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-2xl p-6 shadow-xl">
                <div className="text-orange-200 text-sm mb-2">Calories Today</div>
                <div className="text-4xl font-bold mb-1">{calculateTotalCalories()}</div>
                <div className="text-orange-300 text-sm">Goal: {user.caloriesGoal}</div>
              </div>
            </div>

            {workouts.length > 0 ? (
              <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Calendar className="text-purple-400" />
                  Recent Activity
                </h2>
                <div className="space-y-3">
                  {workouts.slice(0, 3).map(workout => (
                    <div key={workout.id} className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/20">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-bold text-lg">{workout.exercise}</div>
                          <div className="text-purple-300 text-sm">{workout.muscleGroup}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-purple-400">{workout.weight} lbs</div>
                          <div className="text-sm text-purple-300">{workout.sets} × {workout.reps}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-12 border border-purple-500/20 text-center">
                <Dumbbell size={64} className="mx-auto mb-4 text-purple-400" />
                <h3 className="text-2xl font-bold mb-2">No workouts yet!</h3>
                <p className="text-purple-300 mb-6">Start tracking your fitness journey today</p>
                <button onClick={() => setActiveTab('workouts')} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-xl font-bold">
                  Log Your First Workout
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'workouts' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Your Workouts</h2>
              <div className="flex gap-2">
                <button onClick={startWorkoutSession} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg">
                  <Play size={20} /> Start Workout
                </button>
                <button onClick={() => setShowAddWorkout(true)} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg">
                  <Plus size={20} /> Log Past
                </button>
              </div>
            </div>

            {workouts.length === 0 ? (
              <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-12 border border-purple-500/20 text-center">
                <Dumbbell size={64} className="mx-auto mb-4 text-purple-400" />
                <h3 className="text-2xl font-bold mb-2">Start Your Fitness Journey</h3>
                <p className="text-purple-300">Click "Start Workout" to begin tracking your exercises</p>
              </div>
            ) : (
              muscleGroups.map(group => {
                const groupWorkouts = workouts.filter(w => w.muscleGroup === group);
                if (groupWorkouts.length === 0) return null;
                return (
                  <div key={group} className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
                    <h3 className="text-xl font-bold mb-4 text-purple-400">{group}</h3>
                    <div className="space-y-3">
                      {groupWorkouts.map(workout => (
                        <div key={workout.id} className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/20">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-bold text-lg">{workout.exercise}</div>
                              <div className="text-sm text-purple-300">{workout.sets} sets × {workout.reps} reps @ {workout.weight} lbs</div>
                              <div className="text-xs text-purple-400 mt-1">{workout.date}</div>
                            </div>
                            <div className="bg-purple-600 px-3 py-1 rounded-full text-sm">{getStrengthLevel(workout.exercise, workout.weight)}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'nutrition' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Nutrition Tracker</h2>
              <div className="flex gap-2">
                <button onClick={() => setShowPhotoCapture(true)} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-4 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg">
                  <Camera size={20} /> AI Photo
                </button>
                <button onClick={() => setShowAddMeal(true)} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-4 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg">
                  <Plus size={20} /> Add Meal
                </button>
              </div>
            </div>

            <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-bold">Daily Calories</span>
                <span className="text-2xl font-bold text-purple-400">{calculateTotalCalories()} / {user.caloriesGoal}</span>
              </div>
              <div className="w-full bg-purple-900/30 rounded-full h-4 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all" style={{ width: `${Math.min((calculateTotalCalories() / user.caloriesGoal) * 100, 100)}%` }} />
              </div>
            </div>

            <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-xl font-bold mb-4">Today's Meals</h3>
              {meals.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-purple-300">No meals logged yet. Start tracking your nutrition!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {meals.map(meal => (
                    <div key={meal.id} className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/20">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-lg">{meal.name}</div>
                          <div className="text-sm text-purple-300">{meal.time}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-purple-400">{meal.calories} cal</div>
                          <div className="text-sm text-purple-300">{meal.protein}g protein</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'social' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Community Feed</h2>
              <button onClick={() => setShowCreatePost(true)} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg">
                <Plus size={20} /> Create Post
              </button>
            </div>

            <div className="space-y-4">
              {posts.map(post => (
                <div key={post.id} className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">{post.avatar}</div>
                    <div className="flex-1">
                      <div className="font-bold text-lg">{post.user}</div>
                      <div className="text-sm text-purple-300">{post.timestamp}</div>
                    </div>
                  </div>
                  <p className="text-lg mb-4">{post.content}</p>
                  <div className="flex gap-6 text-purple-300">
                    <button onClick={() => likePost(post.id)} className="flex items-center gap-2 hover:text-pink-400 transition-colors">
                      <Heart size={20} /> {post.likes}
                    </button>
                    <button className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                      <MessageCircle size={20} /> {post.comments}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'compare' && (
          <div className="space-y-4">
            <h2 className="text-3xl font-bold mb-6">Compare Your Strength to Animals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {animalComparisons.map((animal, idx) => {
                const maxWorkout = workouts.reduce((max, w) => w.weight > max ? w.weight : max, 0);
                const percentage = maxWorkout > 0 ? Math.min((maxWorkout / animal.userEquivalent) * 100, 100) : 0;
                return (
                  <div key={idx} className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
                    <div className="text-6xl mb-4 text-center">{animal.animal.split(' ')[0]}</div>
                    <h3 className="text-2xl font-bold mb-2 text-center">{animal.animal.split(' ')[1]}</h3>
                    <p className="text-purple-300 text-center mb-4">{animal.strength}</p>
                    <div className="bg-purple-900/30 rounded-lg p-4">
                      <div className="text-sm text-purple-300 mb-2">Your best: {maxWorkout} lbs</div>
                      <div className="text-sm text-purple-300 mb-2">Animal equivalent: {animal.userEquivalent} lbs</div>
                      <div className="w-full bg-purple-900/50 rounded-full h-4 overflow-hidden">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all" style={{ width: `${percentage}%` }} />
                      </div>
                      <div className="text-center mt-2 text-lg font-bold text-purple-400">{percentage.toFixed(1)}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'account' && (
          <div className="space-y-4">
            <h2 className="text-3xl font-bold mb-6">Account Settings</h2>
            
            <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-4xl">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{user.name}</h3>
                  <p className="text-purple-300">{user.email}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/20">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-purple-300">Current Weight</div>
                      <div className="text-2xl font-bold">{user.weight} lbs</div>
                    </div>
                    <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-bold text-sm">
                      Update
                    </button>
                  </div>
                </div>

                <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/20">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-purple-300">Daily Calorie Goal</div>
                      <div className="text-2xl font-bold">{user.caloriesGoal} cal</div>
                    </div>
                    <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-bold text-sm">
                      Update
                    </button>
                  </div>
                </div>

                <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/20">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-purple-300">Account Stats</div>
                      <div className="text-lg font-bold">
                        {user.totalWorkouts} Workouts • {user.streak} Day Streak
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full mt-6 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <LogOut size={20} /> Logout
              </button>
            </div>
          </div>
        )}
      </div>

      {showWorkoutSession && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl p-6 max-w-2xl w-full border border-purple-500/20 shadow-2xl my-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-bold">💪 Active Workout</h3>
              <button onClick={() => setShowWorkoutSession(false)} className="text-purple-300 hover:text-white">
                <X size={28} />
              </button>
            </div>

            {activeWorkout.exercises.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xl font-bold mb-3 text-green-400">Completed Exercises</h4>
                <div className="space-y-3">
                  {activeWorkout.exercises.map((ex, idx) => (
                    <div key={idx} className="bg-green-900/20 rounded-lg p-4 border border-green-500/30">
                      <div className="font-bold text-lg mb-2">{ex.exercise} - {ex.muscleGroup}</div>
                      <div className="flex flex-wrap gap-2">
                        {ex.sets.map((set, setIdx) => (
                          <div key={setIdx} className="bg-green-600/30 px-3 py-1 rounded-full text-sm">
                            Set {setIdx + 1}: {set.weight} lbs × {set.reps}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-purple-900/30 rounded-xl p-6 mb-6 border border-purple-500/20">
              <h4 className="text-xl font-bold mb-4">Current Exercise</h4>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Exercise name (e.g., Bench Press)"
                  value={currentExercise.exercise}
                  onChange={(e) => setCurrentExercise({...currentExercise, exercise: e.target.value})}
                  className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                />
                <select
                  value={currentExercise.muscleGroup}
                  onChange={(e) => setCurrentExercise({...currentExercise, muscleGroup: e.target.value})}
                  className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white"
                >
                  {muscleGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>

                {currentExercise.sets.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="font-bold text-purple-300">Sets Completed:</h5>
                    {currentExercise.sets.map((set, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-purple-800/30 rounded-lg p-3 border border-purple-500/20">
                        <span>Set {idx + 1}: {set.weight} lbs × {set.reps} reps</span>
                        <button onClick={() => deleteSet(idx)} className="text-red-400 hover:text-red-300">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t border-purple-500/20 pt-4">
                  <h5 className="font-bold mb-3 text-purple-300">Add Set</h5>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <input
                      type="number"
                      placeholder="Weight (lbs)"
                      value={currentSet.weight}
                      onChange={(e) => setCurrentSet({...currentSet, weight: e.target.value})}
                      className="bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                    />
                    <input
                      type="number"
                      placeholder="Reps"
                      value={currentSet.reps}
                      onChange={(e) => setCurrentSet({...currentSet, reps: e.target.value})}
                      className="bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                    />
                  </div>
                  <button
                    onClick={addSetToExercise}
                    disabled={!currentSet.weight || !currentSet.reps}
                    className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900/30 disabled:cursor-not-allowed py-3 rounded-lg font-bold flex items-center justify-center gap-2"
                  >
                    <Plus size={20} /> Add Set
                  </button>
                </div>

                {currentExercise.exercise && currentExercise.sets.length > 0 && (
                  <button
                    onClick={finishExercise}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={20} /> Finish Exercise
                  </button>
                )}
              </div>
            </div>

            {activeWorkout.exercises.length > 0 && (
              <button
                onClick={finishWorkout}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 py-4 rounded-lg font-bold text-xl flex items-center justify-center gap-2"
              >
                <CheckCircle size={24} /> Complete Workout
              </button>
            )}
          </div>
        </div>
      )}

      {showAddWorkout && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl p-6 max-w-md w-full border border-purple-500/20 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Log Past Workout</h3>
              <button onClick={() => setShowAddWorkout(false)} className="text-purple-300 hover:text-white">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Exercise name"
                value={newWorkout.exercise}
                onChange={(e) => setNewWorkout({...newWorkout, exercise: e.target.value})}
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
              />
              <select
                value={newWorkout.muscleGroup}
                onChange={(e) => setNewWorkout({...newWorkout, muscleGroup: e.target.value})}
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white"
              >
                {muscleGroups.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-4">
                <input
                  type="number"
                  placeholder="Weight"
                  value={newWorkout.weight}
                  onChange={(e) => setNewWorkout({...newWorkout, weight: e.target.value})}
                  className="bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                />
                <input
                  type="number"
                  placeholder="Reps"
                  value={newWorkout.reps}
                  onChange={(e) => setNewWorkout({...newWorkout, reps: e.target.value})}
                  className="bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                />
                <input
                  type="number"
                  placeholder="Sets"
                  value={newWorkout.sets}
                  onChange={(e) => setNewWorkout({...newWorkout, sets: e.target.value})}
                  className="bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                />
              </div>
              <button
                onClick={addWorkout}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold"
              >
                Add Workout
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddMeal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl p-6 max-w-md w-full border border-purple-500/20 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Add Meal</h3>
              <button onClick={() => setShowAddMeal(false)} className="text-purple-300 hover:text-white">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="What did you eat? (e.g., Chicken salad)"
                value={newMeal.name}
                onChange={(e) => setNewMeal({...newMeal, name: e.target.value})}
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
              />
              
              {!newMeal.calories && (
                <button
                  onClick={analyzeTextMeal}
                  disabled={!newMeal.name || aiAnalyzing}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed py-3 rounded-lg font-bold flex items-center justify-center gap-2"
                >
                  {aiAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>🤖 AI Estimate Calories</>
                  )}
                </button>
              )}

              {newMeal.calories && (
                <>
                  <div className="bg-green-900/30 rounded-lg p-4 border border-green-500/30">
                    <div className="text-sm text-green-300 mb-2">✨ AI Estimated</div>
                    <div className="text-2xl font-bold text-green-400">{newMeal.calories} calories</div>
                    <div className="text-sm text-green-300">{newMeal.protein}g protein</div>
                  </div>
                  
                  <div className="text-sm text-purple-300 text-center">
                    You can manually adjust these values below if needed
                  </div>

                  <input
                    type="number"
                    placeholder="Calories"
                    value={newMeal.calories}
                    onChange={(e) => setNewMeal({...newMeal, calories: e.target.value})}
                    className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                  />
                  <input
                    type="number"
                    placeholder="Protein (g)"
                    value={newMeal.protein}
                    onChange={(e) => setNewMeal({...newMeal, protein: e.target.value})}
                    className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400"
                  />
                  <button
                    onClick={addMeal}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold"
                  >
                    Add Meal
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {showPhotoCapture && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl p-6 max-w-md w-full border border-purple-500/20 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">AI Calorie Scanner</h3>
              <button onClick={() => { setShowPhotoCapture(false); stopCamera(); setCapturedImage(null); }} className="text-purple-300 hover:text-white">
                <X size={24} />
              </button>
            </div>
            
            {!stream && !capturedImage && (
              <div className="bg-purple-900/30 rounded-lg p-12 mb-4 border-2 border-dashed border-purple-500/30 text-center">
                <Camera size={64} className="mx-auto mb-4 text-purple-400" />
                <p className="text-purple-300 mb-4">Take a photo of your meal</p>
                <button
                  onClick={startCamera}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-6 py-3 rounded-lg font-bold"
                >
                  Open Camera
                </button>
              </div>
            )}

            {stream && !capturedImage && (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-64 object-cover bg-black" />
                </div>
                <button
                  onClick={capturePhoto}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold"
                >
                  📸 Capture Photo
                </button>
              </div>
            )}

            {capturedImage && (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden">
                  <img src={capturedImage} alt="Captured meal" className="w-full h-64 object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setCapturedImage(null); startCamera(); }}
                    className="bg-purple-900/30 hover:bg-purple-800/30 py-3 rounded-lg font-bold border border-purple-500/30"
                  >
                    Retake
                  </button>
                  <button
                    onClick={analyzePhoto}
                    disabled={aiAnalyzing}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 py-3 rounded-lg font-bold"
                  >
                    {aiAnalyzing ? 'Analyzing...' : 'Analyze'}
                  </button>
                </div>
              </div>
            )}

            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <p className="text-sm text-purple-400 text-center mt-4">AI will estimate calories and macros from your photo</p>
          </div>
        </div>
      )}

      {showCreatePost && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl p-6 max-w-md w-full border border-purple-500/20 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Create Post</h3>
              <button onClick={() => setShowCreatePost(false)} className="text-purple-300 hover:text-white">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <textarea
                placeholder="Share your fitness journey..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                rows={4}
                className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400 resize-none"
              />
              <button
                onClick={createPost}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <Send size={20} /> Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}d flex items-center justify-center gap-3 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Continue with Facebook
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-4">
                <input type="email" placeholder="Email" value={signupForm.email} onChange={(e) => setSignupForm({...signupForm, email: e.target.value})} className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400" required />
                <input type="password" placeholder="Password" value={signupForm.password} onChange={(e) => setSignupForm({...signupForm, password: e.target.value})} className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-400" required />
                <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold">Sign Up</button>
                
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-purple-500/30"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-transparent text-purple-300">Or continue with</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button type="button" onClick={handleSocialSignup} className="w-full bg-white hover:bg-gray-100 text-gray-900 py-3 rounded-lg font-bold flex items-center justify-center gap-3 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </button>

                  <button type="button" onClick={handleSocialSignup} className="w-full bg-black hover:bg-gray-900 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-3 transition-colors border border-purple-500/30">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                    Continue with GitHub
                  </button>

                  <button type="button" onClick={handleSocialSignup} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bol
