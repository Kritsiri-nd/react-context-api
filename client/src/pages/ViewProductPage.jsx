import { useNavigate, useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
function ViewProductPage() {
  const navigate = useNavigate();
  const {id} = useParams();
  const user = useUser();
  const level = user?.level?? "standard";
  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Product Title</h2>
        <p>Content (Product ID: {id})</p>
      </div>

      <div className="product-promotion-box">
        <h2>คุณคือสมาชิกในระดับ ({level}) ดังนั้นคุณได้สิทธิพิเศษลด 50%</h2>
        <button onClick={() => alert("🥳🥳🥳🥳")}>กดรับสิทธิ</button>
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
