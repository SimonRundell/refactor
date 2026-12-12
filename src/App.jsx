import { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import Sidebar from './components/Sidebar';
import Workbench from './components/Workbench';
import PrinciplesPage from './components/PrinciplesPage';
import Footer from './components/Footer';
import CMFloatAd from './cmFloatAd';
import { exercises } from './data/exercises';
import { usePyodide } from './hooks/usePyodide';
import { useProgress } from './hooks/useProgress';

/**
 * Root application component. Owns navigation between the Home, Practice
 * and Principles views, the selected exercise, and the shared Pyodide
 * runtime.
 * @returns {JSX.Element}
 */
function App() {
  const [activeView, setActiveView] = useState('home');
  const [selectedExerciseId, setSelectedExerciseId] = useState(exercises[0].id);
  const [principleScrollTarget, setPrincipleScrollTarget] = useState(null);

  const { pyodide, status: pyodideStatus, error: pyodideError } = usePyodide();
  const { progress, getStatus, getSavedCode, setCode, setStatus } = useProgress();

  const selectedExercise = exercises.find((exercise) => exercise.id === selectedExerciseId);
  const hasProgress = Object.keys(progress).length > 0;

  function handleViewPrinciple(principleId) {
    setPrincipleScrollTarget(principleId);
    setActiveView('principles');
  }

  return (
    <div className="app-shell">
      <Header activeView={activeView} onViewChange={setActiveView} />

      <div className="app-body">
        {activeView === 'home' ? (
          <main className="app-main app-main--home">
            <HomePage hasProgress={hasProgress} onStart={() => setActiveView('practice')} />
          </main>
        ) : activeView === 'practice' ? (
          <>
            <Sidebar
              selectedId={selectedExerciseId}
              onSelect={setSelectedExerciseId}
              getStatus={getStatus}
            />
            <main className="app-main">
              <Workbench
                key={selectedExercise.id}
                exercise={selectedExercise}
                pyodide={pyodide}
                pyodideStatus={pyodideStatus}
                pyodideError={pyodideError}
                savedCode={getSavedCode(selectedExercise.id)}
                onCodeChange={(code) => setCode(selectedExercise.id, code)}
                onStatusChange={(status) => setStatus(selectedExercise.id, status)}
                onViewPrinciple={handleViewPrinciple}
              />
            </main>
          </>
        ) : (
          <main className="app-main app-main--principles">
            <PrinciplesPage scrollToId={principleScrollTarget} />
          </main>
        )}
      </div>

      <Footer />
      <CMFloatAd />
    </div>
  );
}

export default App;
