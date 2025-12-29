import React from "react";
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import AllTask from "../others/AllTask";

const AdmineDashboard = (props) => {
  return (
    <div>
      <CreateTask changeUser={props.changeUser} />
      <AllTask />
    </div>
  );
};

export default AdmineDashboard;
