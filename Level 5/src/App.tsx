import { useState } from 'react'
import { lazy, Suspense } from "react";
import TaskList from './components/TaskList'
import LoginForm from './demo/Forms'
import ErrorBoundary from './components/ErrorBoundary'
import TaskListExample from './components/exTaskList'
import { Route, Routes } from 'react-router-dom';

const DashBoard = lazy(() => import("./components/DashBoard"));

function App() {
  const [count, setCount] = useState(0);
  return(
    <>
    {/** Lazy Laoding */}
      <Routes>
          <Route path="/" element={
            <Suspense fallback={<div>Loading...</div>}>
              <DashBoard />
            </Suspense>}>
          </Route>
      </Routes>
    </>
  );
}

export default App
