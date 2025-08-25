import { useUser } from "../context/UserContext.jsx";

function AppHeader() {
  const user = useUser();
  const name = user?.username?? "Guest"
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ ({name})</h2>
    </div>
  );
}

export default AppHeader;
