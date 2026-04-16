import { BrowserRouter as Router } from 'react-router-dom';
import { Cookies } from 'react-cookie'
import { Layout } from 'antd';
import Pages from '@/Routes'
import Login from "@/Layout/Login";
import SideBar from '@/Layout/SideBar'
import NavBar from '@/Layout/NavBar'
import '@/styles/GlobalStyle.scss'
import { useState, useRef } from 'react';
function App() {
  const cookie = new Cookies();
  const [SideBarWidth, setSidbarWidth] = useState(0)
  const timeoutRef = useRef(null);

  const resetSidebarTimeout = () => {
    // clear timeout cũ
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // set timeout mới
    timeoutRef.current = setTimeout(() => {
      setSidbarWidth(0);
    }, 3000);
  };
  return (
    <Router>
      <div className="App">
        {cookie.get('accessToken') ? (
          <Layout>
            <SideBar SideBarWidth={SideBarWidth} setSidbarWidth={setSidbarWidth} resetSidebarTimeout = {resetSidebarTimeout} />
            <Layout style={{
              backgroundColor: '#ebf2f0'
            }}>
              <NavBar setSidbarWidth={setSidbarWidth} resetSidebarTimeout = {resetSidebarTimeout} />
              <Pages />
            </Layout>
          </Layout>
        ) : (
          <Login />
        )}
      </div>
    </Router>
  );
}
export default App;