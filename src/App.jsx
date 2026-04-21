import "./App.css";

import Header from "./components/Layout/Header";
import Sidebar from "./components/Layout/Sidebar";
import Footer from "./components/Layout/Footer";
import CreatePost from "./components/Post/CreatePost";
import PostList from "./components/Post/PostList";
import PostCard from "./components/Post/PostCard";
import Button from "./components/Shared/Button";
import Card from "./components/Shared/Card";
import Input from "./components/Shared/Input";

function App() {
  return (
    <div className="app-container">
      
      {/* Top Header */}
      <Header />

      <div className="main-layout">
        
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="content">
          <CreatePost />
        </main>

      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;