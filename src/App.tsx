import { HashRouter, Route, Routes } from 'react-router'
import './App.css'
import Greetings from './components/greeting'
import Profile from './components/profile'
import ItemList from './components/ItemList'
import ItemOverlay from './components/itemOverlay'
import NewItem from './components/Newitem'
import Register from './components/Example'
import UserRegistration from './components/UserRegistration'

function App() {
  return (
    <div className="card">
      <HashRouter>
      <Routes>
        <Route index element={<Greetings message="This content is rendered on the browser" />} />
        <Route path="/test1" element={<Greetings message='test1'></Greetings>}/>
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path='/profile/:id/:group' element={<Profile/>}/>
        <Route path='/item' element={<ItemOverlay/>}>
          <Route index element={<ItemList/>}></Route>
          <Route path="new" element={<NewItem/>} />
        </Route>
        <Route path="/example" element={<Register />} />
        <Route path="/user-registration" element={<UserRegistration />} />
      </Routes>
      </HashRouter>
    </div>
  )
}

export default App