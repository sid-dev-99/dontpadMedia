import Layout from './components/Layout'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import PadProfile from './components/PadProfile'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />} />
      <Route path="/:padName" element={<PadProfile />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App

/*
use router add path as 

path = '/path/:sublink'

path = "userId/:posts
go to posts section 
use, 

const {stateValue} = useParams()
render something based on render value

const {padName} = useParams()

navigate("/path/${finalPad}")



*/