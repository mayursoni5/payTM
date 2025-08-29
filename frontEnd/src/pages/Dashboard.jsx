import { Appbar } from "../components/Appbar";
import { Balance } from "../components/Balance";
import { Users } from "../components/Users";
import { useAuthCheck } from "../hooks/useAuthCheck";

export const Dashboard = () => {
  const { user } = useAuthCheck();
  return (
    <div>
      <Appbar />
      <div className="m-8">
        <Balance />
        <Users />
      </div>
    </div>
  );
};
