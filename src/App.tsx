import React, { useState, useEffect, useMemo } from 'react';
import { 
  Folder, 
  Task, 
  ScreenType, 
  PriorityIntensity 
} from './types';
import { initialFolders, initialTasks } from './mockData';
import { TodayDashboard } from './screens/TodayDashboard';
import { CalendarView } from './screens/CalendarView';
import { FolderSystemsView } from './screens/FolderSystemsView';
import { FolderDetailView } from './screens/FolderDetailView';
import { LoginSignup } from './screens/LoginSignup';
import { ProfileSettings } from './screens/ProfileSettings';
import { AddEditFolderView } from './screens/AddEditFolderView';

import { BottomNavigation } from './components/BottomNavigation';
import { FloatingActionButton } from './components/FloatingActionButton';
import { AddTaskModal } from './components/AddTaskModal';

// Firebase Integrations
import { onAuthStateChanged, User, signOut, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  updateDoc, 
  getDocs 
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';

import { 
  Smartphone, 
  Info, 
  BookOpen, 
  Terminal, 
  FolderGit2, 
  Play, 
  Check, 
  FileCode,
  Sparkles
} from 'lucide-react';

export default function App() {
  // State for data
  const [tasks, setTasks] = useState<Task[]>([]);
  const [rawFolders, setRawFolders] = useState<Folder[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  
  // Navigation & session state
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('Today');
  const [userEmail, setUserEmail] = useState<string>('');
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dynamic folder states computed on the fly based on current synchronized tasks
  const folders = useMemo(() => {
    return rawFolders.map(folder => {
      const associated = tasks.filter(t => t.folderId === folder.id);
      const completed = associated.filter(t => t.completed);
      return {
        ...folder,
        taskCount: associated.length,
        completedCount: completed.length
      };
    });
  }, [rawFolders, tasks]);

  // Bootstrap custom folders and tasks for user's starting profile in Firestore
  const initializeUserDataInFirestore = async (uid: string) => {
    try {
      await setDoc(doc(db, 'users', uid), {
        uid,
        email: auth.currentUser?.email || '',
        createdAt: new Date().toISOString()
      });

      // Populate default folders
      for (const folder of initialFolders) {
        await setDoc(doc(db, 'users', uid, 'folders', folder.id), folder);
      }

      // Populate default tasks
      for (const task of initialTasks) {
        await setDoc(doc(db, 'users', uid, 'tasks', task.id), task);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${uid}/initialization`);
    }
  };

  // Listen to Auth State Changes
  useEffect(() => {
    setPersistence(auth, browserLocalPersistence).catch((err) => {
      console.warn("Auth persistence failed: ", err);
    });

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
      if (firebaseUser) {
        setUserEmail(firebaseUser.email || '');
        setCurrentScreen('Today');
      } else {
        setUserEmail('');
        setCurrentScreen('Login');
      }
    });
    return () => unsubscribe();
  }, []);

  // Listen to Firestore folders and tasks whenever user is active, with local fallback for offline mode
  useEffect(() => {
    if (!user) {
      // Offline fallback
      const prevFolders = localStorage.getItem('offline_folders');
      const prevTasks = localStorage.getItem('offline_tasks');
      if (prevFolders) {
        setRawFolders(JSON.parse(prevFolders));
      } else {
        setRawFolders(initialFolders);
        localStorage.setItem('offline_folders', JSON.stringify(initialFolders));
      }
      if (prevTasks) {
        setTasks(JSON.parse(prevTasks));
      } else {
        setTasks(initialTasks);
        localStorage.setItem('offline_tasks', JSON.stringify(initialTasks));
      }
      return;
    }

    const foldersRef = collection(db, 'users', user.uid, 'folders');
    const tasksRef = collection(db, 'users', user.uid, 'tasks');

    const unsubFolders = onSnapshot(query(foldersRef), (snapshot) => {
      const dbFolders: Folder[] = [];
      snapshot.forEach((dt) => {
        dbFolders.push(dt.data() as Folder);
      });

      if (snapshot.size === 0) {
        initializeUserDataInFirestore(user.uid);
      } else {
        dbFolders.sort((a, b) => a.name.localeCompare(b.name));
        setRawFolders(dbFolders);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/folders`);
    });

    const unsubTasks = onSnapshot(query(tasksRef), (snapshot) => {
      const dbTasks: Task[] = [];
      snapshot.forEach((dt) => {
        dbTasks.push(dt.data() as Task);
      });
      dbTasks.sort((a, b) => a.id.localeCompare(b.id));
      setTasks(dbTasks);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/tasks`);
    });

    return () => {
      unsubFolders();
      unsubTasks();
    };
  }, [user]);

  // Handlers
  const handleToggleComplete = async (id: string) => {
    if (!user) {
      const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      setTasks(updated);
      localStorage.setItem('offline_tasks', JSON.stringify(updated));
      return;
    }
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    try {
      const taskRef = doc(db, 'users', user.uid, 'tasks', id);
      await updateDoc(taskRef, { completed: !task.completed });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}/tasks/${id}`);
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!user) {
      const updated = tasks.filter(t => t.id !== id);
      setTasks(updated);
      localStorage.setItem('offline_tasks', JSON.stringify(updated));
      return;
    }
    try {
      const taskRef = doc(db, 'users', user.uid, 'tasks', id);
      await deleteDoc(taskRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/tasks/${id}`);
    }
  };

  const handleAddTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const newId = `task-${Date.now()}`;
    const newTask: Task = {
      ...taskData,
      id: newId,
      completed: false,
      createdAt: new Date().toISOString()
    };
    if (!user) {
      const updated = [...tasks, newTask];
      setTasks(updated);
      localStorage.setItem('offline_tasks', JSON.stringify(updated));
      if (currentScreen !== 'Today' && currentScreen !== 'Folders') {
        setCurrentScreen('Today');
      }
      return;
    }
    try {
      const taskRef = doc(db, 'users', user.uid, 'tasks', newId);
      await setDoc(taskRef, newTask);
      
      if (currentScreen !== 'Today' && currentScreen !== 'Folders') {
        setCurrentScreen('Today');
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/tasks/${newId}`);
    }
  };

  const handleFolderSave = async (folderData: { id?: string; name: string; color: string; icon: string }) => {
    if (folderData.id) {
      // Modifying/Editing Existing Archive
      if (!user) {
        const updated = rawFolders.map(f => f.id === folderData.id 
          ? { ...f, name: folderData.name, color: folderData.color, icon: folderData.icon } 
          : f
        );
        setRawFolders(updated);
        localStorage.setItem('offline_folders', JSON.stringify(updated));
        setCurrentScreen('Folders');
        return;
      }
      try {
        const docRef = doc(db, 'users', user.uid, 'folders', folderData.id);
        await updateDoc(docRef, {
          name: folderData.name,
          color: folderData.color,
          icon: folderData.icon
        });
        setCurrentScreen('Folders');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}/folders/${folderData.id}`);
      }
    } else {
      // Establishing/Creating New Archive
      const newId = `folder-${Date.now()}`;
      const newFolder: Folder = {
        id: newId,
        name: folderData.name,
        color: folderData.color,
        icon: folderData.icon,
        taskCount: 0,
        completedCount: 0
      };
      if (!user) {
        const updated = [...rawFolders, newFolder];
        setRawFolders(updated);
        localStorage.setItem('offline_folders', JSON.stringify(updated));
        setCurrentScreen('Folders');
        return;
      }
      try {
        const docRef = doc(db, 'users', user.uid, 'folders', newId);
        await setDoc(docRef, newFolder);
        setCurrentScreen('Folders');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/folders/${newId}`);
      }
    }
  };

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setCurrentScreen('Today');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUserEmail('');
      setCurrentScreen('Login');
    } catch (error) {
      console.error("Logout failed: ", error);
    }
  };

  const handleResetData = async () => {
    if (!user) {
      setRawFolders(initialFolders);
      setTasks(initialTasks);
      localStorage.setItem('offline_folders', JSON.stringify(initialFolders));
      localStorage.setItem('offline_tasks', JSON.stringify(initialTasks));
      setCurrentScreen('Today');
      return;
    }
    try {
      const tasksRef = collection(db, 'users', user.uid, 'tasks');
      const tasksSnap = await getDocs(tasksRef);
      for (const d of tasksSnap.docs) {
        await deleteDoc(d.ref);
      }

      await initializeUserDataInFirestore(user.uid);
      setCurrentScreen('Today');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/reset`);
    }
  };

  const handleFolderSelect = (folderId: string) => {
    setSelectedFolderId(folderId);
    setCurrentScreen('FolderDetail');
  };

  const activeFolder = folders.find(f => f.id === selectedFolderId);
  const editingFolder = useMemo(() => {
    if (!editingFolderId) return null;
    return rawFolders.find(f => f.id === editingFolderId) || null;
  }, [editingFolderId, rawFolders]);

  // Determine current screen to display
  const renderScreen = () => {
    if (authLoading) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center p-4 h-full bg-[#0A0A0A]">
          <div className="w-8 h-8 border-2 border-[#6366F1] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
            CONNECTING NODES...
          </p>
        </div>
      );
    }

    // If not logged in, force Login gate
    if (!userEmail) {
      return <LoginSignup onLoginSuccess={handleLoginSuccess} />;
    }

    switch (currentScreen) {
      case 'Today':
        return (
          <TodayDashboard 
            tasks={tasks}
            folders={folders}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onNavigateToSettings={() => setCurrentScreen('Profile')}
            onNavigateToFolders={() => setCurrentScreen('Folders')}
          />
        );
      case 'Calendar':
        return (
          <CalendarView 
            tasks={tasks}
            folders={folders}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
          />
        );
      case 'Folders':
        return (
          <FolderSystemsView 
            folders={folders}
            onFolderSelect={handleFolderSelect}
            onAddFolder={() => {
              setEditingFolderId(null);
              setCurrentScreen('AddFolder');
            }}
          />
        );
      case 'FolderDetail':
        return activeFolder ? (
          <FolderDetailView 
            folder={activeFolder}
            tasks={tasks}
            onBack={() => setCurrentScreen('Folders')}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onEditFolder={(id) => {
              setEditingFolderId(id);
              setCurrentScreen('EditFolder');
            }}
          />
        ) : (
          <FolderSystemsView 
            folders={folders}
            onFolderSelect={handleFolderSelect}
            onAddFolder={() => {
              setEditingFolderId(null);
              setCurrentScreen('AddFolder');
            }}
          />
        );
      case 'AddFolder':
        return (
          <AddEditFolderView 
            onBack={() => setCurrentScreen('Folders')}
            onSave={handleFolderSave}
          />
        );
      case 'EditFolder':
        return (
          <AddEditFolderView 
            folder={editingFolder}
            onBack={() => {
              if (selectedFolderId) {
                setCurrentScreen('FolderDetail');
              } else {
                setCurrentScreen('Folders');
              }
            }}
            onSave={handleFolderSave}
          />
        );
      case 'Profile':
        return (
          <ProfileSettings 
            userEmail={userEmail}
            onLogout={handleLogout}
            onResetData={handleResetData}
          />
        );
      case 'Login':
        return <LoginSignup onLoginSuccess={handleLoginSuccess} />;//
      default:
        return (
          <TodayDashboard 
            tasks={tasks}
            folders={folders}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onNavigateToSettings={() => setCurrentScreen('Profile')}
            onNavigateToFolders={() => setCurrentScreen('Folders')}
          />
        );
    }
  };

  const showNavbar = userEmail && !['Login', 'AddFolder', 'EditFolder'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-[#060608] text-on-background font-sans p-4 md:p-8 flex flex-col justify-between relative overflow-hidden">
      
      {/* Background Orbs simulating depth / stitch styling */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#5E5CE6]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#BF5AF2]/5 blur-[120px] pointer-events-none" />

      {/* Main Spacious Workspace for Laptop View */}
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col items-center justify-center pt-2 pb-6 z-10">
        
        {/* Core Aurelius Program Portal */}
        <div className="w-full h-[760px] bg-[#000000] rounded-[28px] border border-white/10 relative shadow-[0_24px_80px_rgba(0,0,0,0.95)] flex flex-col justify-between overflow-hidden select-none">
          
          {/* Desktop application screen viewport */}
          <div className="flex-1 relative overflow-hidden bg-[#0A0A0A]">
            {renderScreen()}
          </div>

          {/* Floating Action trigger for objectives */}
          {showNavbar && currentScreen !== 'FolderDetail' && (
            <FloatingActionButton onClick={() => setIsModalOpen(true)} />
          )}

          {/* Task modal mapped inside viewport context */}
          {showNavbar && (
            <AddTaskModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              folders={folders}
              onAddTask={handleAddTask}
            />
          )}

          {/* Bottom navigation dock */}
          {showNavbar && (
            <BottomNavigation 
              currentScreen={currentScreen}
              onScreenChange={setCurrentScreen}
            />
          )}

        </div>

      </div>

      {/* Standard desktop foot alignment */}
      <footer className="max-w-4xl mx-auto w-full border-t border-white/5 pt-4 pb-2 mt-auto text-center flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-2 select-none">
        <span>Designed under the principle of Cognitive Stillness. Aurelius Productivity Suite.</span>
        <div className="flex gap-4 font-mono text-[10px]">
          <span>Email: sapnachhonkar1984@gmail.com</span>
          <span>Aurelius Web Program Client</span>
        </div>
      </footer>

    </div>
  );
}
