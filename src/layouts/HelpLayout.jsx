import { Outlet, NavLink } from "react-router-dom";

function HelpLayout() {
  return (
    <div className="help-layout">
      <h2>Help Section</h2>
      <p>Can get the different kinds of help</p>
      <nav>
        <NavLink to="faq">View The FAQ</NavLink>
        <NavLink to="contact">Contact Us</NavLink>
      </nav>

      <Outlet />
    </div>
  );
}

export default HelpLayout;
