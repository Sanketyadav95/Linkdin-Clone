import React from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Feed from '../../components/Feed/Feed';
import Widgets from '../../components/Widgets/Widgets';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="container">
        <div className="home__content">
          <Sidebar />
          <Feed />
          <Widgets />
        </div>
      </div>
    </div>
  );
}

export default Home;