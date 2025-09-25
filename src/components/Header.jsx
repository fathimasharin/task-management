import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <h1><Link to="/">TaskApp</Link></h1>
        <nav>
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}

