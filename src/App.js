import { useState } from 'react';
import './App.css';
import LoginPage from './pages/login';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Sidebar from './pages/loggedIn/sidebar';
import RouteProtection from './ReuseableComponents/routeProtection';
import Dashboard from './pages/loggedIn/dashboard';
import NewTest from './pages/loggedIn/newtest';
import Records from './pages/loggedIn/records';

function App() {
  const [records, setRecords] = useState([
    {name:'Azhar Solangi', age:30, result:false,date:'28/06/2025', gender:'male'},
    {name:'Abdul Raheem', age:39, result:true,date:'20/06/2025',gender:'male'},
    {name:'Kainat', age:33, result:true,date:'15/06/2025',gender:'female'},
  ])
  const getInitialElement = () => {
    const user = localStorage.getItem('user');
    let component;
    if (user) {
      component = <div className='flex'><Sidebar/><Dashboard records={records}/></div>
} else {
      component = <LoginPage />;
    }
    return component;
  }
  let routes = createBrowserRouter([
    {path:'/', element:getInitialElement()},
    {path:'/dashbord', element:<RouteProtection/>,
      children:[
      {path:'/dashbord/', element:<Sidebar/>, children:[
        {path:'/dashbord/', element:<Dashboard records={records}/>},
        {path:'/dashbord/newtest', element:<NewTest records={records} setRecords={setRecords}/>},
        {path:'/dashbord/records', element:<Records records={records} setRecords={setRecords}/>}
      ]}
    ]},
  ]) 
  return (
    <div>
      <RouterProvider router={routes} />
    </div>
  );
}

export default App;
