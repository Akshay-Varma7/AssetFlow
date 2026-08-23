import { BrowserRouter , Routes , Route } from 'react-router-dom'
import './App.css'
import { Login } from "./Login";
import { SignUp } from "./SignUp";
//index = path ofpar Route: def is /
//useNavigate instance  is a func (hook)- pass "route"

function App() {
 
  return (
    <BrowserRouter>

      <Routes>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          {/* <Route path="/landing" element={<Landing />} /> */}
          {/* App routes */}
        </Routes>   

          {/*all routes are children of this layout/ path='dashboard'*/}
        {/* <Route path='/' element={<Layout/>} >
          
          <Route index element={<OrganisationSetup/>} />
        </Route> */}
      </Routes>
      {/* main is route children to parent if outlet 1.direct by navigate or 2. from par to click on nav // and here parent is often an layout with navlink,nav and outlet */}
      {/* navs are buttons and route is actual path and element linking config */}

    </BrowserRouter>
  )
}

export default App
