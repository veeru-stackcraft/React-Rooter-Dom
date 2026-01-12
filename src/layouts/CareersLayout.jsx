import { Outlet } from "react-router-dom";

function CareersLayout() {
  return (
    <div className="careers-Layout">
      <h2> Careers Page</h2>
      <p>Your Dreem job search ends here</p>
      <Outlet />
    </div>
  );
}

export default CareersLayout;
