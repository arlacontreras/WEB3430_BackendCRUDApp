import './App.css';
import Main from './components/Main.jsx'
import Layout from './components/Layout.jsx'
import ProjectList from './components/ProjectList.jsx'
import ProjectForm from './components/ProjectForm.jsx'
import About from './components/About.jsx'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { useState, createContext, useEffect} from 'react'

export const ProjectContext = createContext()

function App() {

  const [projects, setProjects] = useState([]);
  const [DBUpdated, setDBUpdated] = useState(false);

  useEffect(() => {
    fetch('api/projects', {
      method: "GET",
    })
      .then((response) => {
        return response.json();
      })
      .then((resp) => {
        setProjects(resp)
        setDBUpdated(false)
      })
      .catch((err) => {
        // Code called when an error occurs during the request
        console.log(err.message);
      });
  }, [DBUpdated])

  return (
    <ProjectContext.Provider value={{ projects, setProjects, setDBUpdated }}>
      <Router>

        <div className="App">


          <Routes>
            <Route path="/" element={<Layout />}>
              <Route path="/list" element={<ProjectList />}></Route>
              <Route path="/project/:pid" element={<ProjectForm />}></Route>
              <Route path="/project" element={<ProjectForm />}></Route>
              <Route path="/about" element={<About />}></Route>
              <Route exact path="/" element={<Main />}></Route>
            </Route>
          </Routes>

        </div>
        </Router>
    </ProjectContext.Provider>
  );
}

export default App;
